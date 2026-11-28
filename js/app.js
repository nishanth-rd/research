// App State
let currentTab = 'ai';
const cache = {};
let currentSearch = '';
let selectedYear = 'all';
let selectedSignal = 'all';
let selectedCategory = 'all';
let selectedArea = 'all';

// DOM Elements
const contentContainer = document.getElementById('content-container');
const tabButtons = document.querySelectorAll('.tab-tile');
const searchInput = document.getElementById('search-input');
const yearFilterBar = document.getElementById('year-filter-bar');
const signalFilterBar = document.getElementById('signal-filter-bar');
const categoryFilterBar = document.getElementById('category-filter-bar');
const areaFilterBar = document.getElementById('area-filter-bar');
const modalOverlay = document.getElementById('modal-overlay');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalWarningBox = document.getElementById('modal-warning-box');
const modalPointsList = document.getElementById('modal-points-list');
const modalPaperLink = document.getElementById('modal-paper-link');

// Tab Configuration Mapping
const TABS = {
  ai: { file: './data/ai.json' },
  edge: { file: './data/edge.json' },
  transport: { file: './data/transport.json' },
  enterprise: { file: './data/enterprise.json' },
  security: { file: './data/security.json' },
  science: { file: './data/science.json' },
  repos: { file: './data/repos.json' },
  usecases: { file: './data/usecases.json' }
};

// Cross-Tab Signal Filter Definitions
const SIGNAL_FILTERS = [
  { id: 'all', label: 'All Highlights' },
  { id: 'opensource-model', label: 'Open-Source Model' },
  { id: 'top-researchers', label: "Top Researchers' Pick" },
  { id: 'industry-dev-attention', label: 'Most Dev & Industry Attention' }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  loadTab(currentTab);
});

function setupEventListeners() {
  // Tab Switching
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      if (tabId === currentTab) return;

      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentTab = tabId;
      currentSearch = '';
      selectedSignal = 'all';
      selectedCategory = 'all';
      selectedArea = 'all';
      if (searchInput) searchInput.value = '';
      loadTab(currentTab);
    });
  });

  // Search Filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase().trim();
      refreshFilterBars();
      renderCurrentTab();
    });
  }

  // Modal Close Events
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

function getTabItems(data) {
  if (!data) return [];
  return (data.papers || [])
    .concat(data.paradigms || [])
    .concat(data.repos || [])
    .concat(data.usecases || []);
}

function matchesSearch(item) {
  if (!currentSearch) return true;
  const matchTitle = (item.title || '').toLowerCase().includes(currentSearch);
  const matchTeaser = (item.teaser || '').toLowerCase().includes(currentSearch);
  const matchTags = (item.tags || []).some(t => t.toLowerCase().includes(currentSearch));
  const matchAuthors = (item.authors || '').toLowerCase().includes(currentSearch);
  const matchSlug = (item.repoSlug || '').toLowerCase().includes(currentSearch);
  const matchArea = (item.areaLabel || '').toLowerCase().includes(currentSearch);
  const matchDeploy = (item.deploymentMode || '').toLowerCase().includes(currentSearch);
  const matchYear = String(item.year || '').includes(currentSearch);
  return matchTitle || matchTeaser || matchTags || matchAuthors || matchSlug || matchArea || matchDeploy || matchYear;
}

function matchesSignal(item, signalId = selectedSignal) {
  if (signalId === 'all') return true;
  return Array.isArray(item.signals) && item.signals.includes(signalId);
}

function matchesYear(item) {
  if (selectedYear === 'all') return true;
  return String(item.year) === selectedYear;
}

function matchesCategory(item, categoryId = selectedCategory) {
  if (categoryId === 'all') return true;
  return item.category === categoryId;
}

function matchesArea(item, areaId = selectedArea) {
  if (areaId === 'all') return true;
  return item.area === areaId;
}

function refreshFilterBars() {
  renderSignalPills();
  renderCategoryPills();
  renderAreaPills();
}

// Fetch and Cache Tab Data
async function loadTab(tabId) {
  contentContainer.innerHTML = '<div style="text-align:center; padding: 3rem; color: #94a3b8;">Loading research insights...</div>';

  try {
    if (!cache[tabId]) {
      const tabConfig = TABS[tabId] || { file: `./data/${tabId}.json` };
      const response = await fetch(tabConfig.file);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      cache[tabId] = await response.json();
    }
    const items = getTabItems(cache[tabId]);
    const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
    // Default to All Years on Repos and Use Cases tabs, or latest year on research tabs
    selectedYear = (tabId === 'repos' || tabId === 'usecases')
      ? 'all'
      : (availableYears.length > 0 ? String(availableYears[0]) : 'all');

    renderYearPills();
    refreshFilterBars();
    renderCurrentTab();
  } catch (error) {
    console.error('Failed to load tab data:', error);
    contentContainer.innerHTML = `
      <div style="text-align:center; padding: 3rem; color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 12px; background: rgba(239, 68, 68, 0.05);">
        <p style="font-weight: 600; margin-bottom: 0.5rem;">Failed to load research data.</p>
        <p style="font-size: 0.85rem; color: #94a3b8;">Please ensure files exist in <code>./data/</code> or check your network connection.</p>
      </div>
    `;
  }
}

// Render Year Navigation Filter Bar
function renderYearPills() {
  if (!yearFilterBar) return;
  const data = cache[currentTab];
  if (!data) return;

  const items = getTabItems(data);
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);

  let pillsHtml = `
    <button class="year-pill ${selectedYear === 'all' ? 'active' : ''}" data-year="all" type="button">
      All Years (${items.length})
    </button>
  `;

  availableYears.forEach(year => {
    const count = items.filter(p => p.year === year).length;
    pillsHtml += `
      <button class="year-pill ${selectedYear === String(year) ? 'active' : ''}" data-year="${year}" type="button">
        ${year} (${count})
      </button>
    `;
  });

  yearFilterBar.innerHTML = pillsHtml;

  yearFilterBar.querySelectorAll('.year-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedYear = pill.getAttribute('data-year');
      yearFilterBar.querySelectorAll('.year-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      refreshFilterBars();
      renderCurrentTab();
    });
  });
}

// Render Cross-Tab Signal Filter Bar
function renderSignalPills() {
  if (!signalFilterBar) return;
  const data = cache[currentTab];
  if (!data) return;

  const baseItems = getTabItems(data).filter(item =>
    matchesYear(item) && matchesCategory(item) && matchesArea(item) && matchesSearch(item)
  );

  let html = '<span class="filter-bar-label">Focus:</span>';
  SIGNAL_FILTERS.forEach(sig => {
    const count = sig.id === 'all'
      ? baseItems.length
      : baseItems.filter(item => matchesSignal(item, sig.id)).length;
    html += `
      <button class="signal-pill ${selectedSignal === sig.id ? 'active' : ''}" data-signal="${sig.id}" type="button">
        ${escapeHtml(sig.label)} (${count})
      </button>
    `;
  });

  signalFilterBar.innerHTML = html;

  signalFilterBar.querySelectorAll('.signal-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedSignal = pill.getAttribute('data-signal');
      signalFilterBar.querySelectorAll('.signal-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderCategoryPills();
      renderAreaPills();
      renderCurrentTab();
    });
  });
}

// Render Category / Industry Sector Filter Bar (Repos & Use Cases Tabs)
function renderCategoryPills() {
  if (!categoryFilterBar) return;
  const data = cache[currentTab];
  if (!data || (currentTab !== 'repos' && currentTab !== 'usecases') || !Array.isArray(data.categories)) {
    categoryFilterBar.style.display = 'none';
    categoryFilterBar.innerHTML = '';
    return;
  }

  categoryFilterBar.style.display = 'flex';
  const baseItems = getTabItems(data).filter(item =>
    matchesYear(item) && matchesSignal(item) && matchesArea(item) && matchesSearch(item)
  );

  const label = currentTab === 'usecases' ? 'Sector:' : 'Group:';
  const allLabel = currentTab === 'usecases' ? 'All Sectors' : 'All Categories';

  let html = `<span class="filter-bar-label">${label}</span>
    <button class="category-pill ${selectedCategory === 'all' ? 'active' : ''}" data-category="all" type="button">
      ${allLabel} (${baseItems.length})
    </button>
  `;

  data.categories.forEach(cat => {
    const count = baseItems.filter(item => item.category === cat.id).length;
    html += `
      <button class="category-pill ${selectedCategory === cat.id ? 'active' : ''}" data-category="${escapeHtml(cat.id)}" type="button">
        ${escapeHtml(cat.title)} (${count})
      </button>
    `;
  });

  categoryFilterBar.innerHTML = html;

  categoryFilterBar.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedCategory = pill.getAttribute('data-category');
      categoryFilterBar.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderSignalPills();
      renderAreaPills();
      renderCurrentTab();
    });
  });
}

// Render ML / EdgeAI Area Filter Bar (Use Cases Tab)
function renderAreaPills() {
  if (!areaFilterBar) return;
  const data = cache[currentTab];
  if (!data || currentTab !== 'usecases' || !Array.isArray(data.areas)) {
    areaFilterBar.style.display = 'none';
    areaFilterBar.innerHTML = '';
    return;
  }

  areaFilterBar.style.display = 'flex';
  const baseItems = getTabItems(data).filter(item =>
    matchesYear(item) && matchesSignal(item) && matchesCategory(item) && matchesSearch(item)
  );

  let html = `<span class="filter-bar-label">Area:</span>
    <button class="category-pill ${selectedArea === 'all' ? 'active' : ''}" data-area="all" type="button">
      All Areas (${baseItems.length})
    </button>
  `;

  data.areas.forEach(area => {
    const count = baseItems.filter(item => item.area === area.id).length;
    html += `
      <button class="category-pill ${selectedArea === area.id ? 'active' : ''}" data-area="${escapeHtml(area.id)}" type="button">
        ${escapeHtml(area.title)} (${count})
      </button>
    `;
  });

  areaFilterBar.innerHTML = html;

  areaFilterBar.querySelectorAll('.category-pill[data-area]').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedArea = pill.getAttribute('data-area');
      areaFilterBar.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderSignalPills();
      renderCategoryPills();
      renderCurrentTab();
    });
  });
}

// Render Current Tab Based on Type
function renderCurrentTab() {
  const data = cache[currentTab];
  if (!data) return;

  if (currentTab === 'enterprise') {
    renderEnterpriseTab(data);
  } else if (currentTab === 'repos') {
    renderReposTab(data);
  } else if (currentTab === 'usecases') {
    renderUseCasesTab(data);
  } else {
    renderStandardResearchTab(data);
  }
}

// Render Standard Tabs (AI, Edge, Transport)
function renderStandardResearchTab(data) {
  let html = '';
  const items = getTabItems(data);
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
  const latestYearStr = availableYears.length > 0 ? String(availableYears[0]) : '';

  if (
    data.macroTrends &&
    (selectedYear === 'all' || selectedYear === latestYearStr) &&
    selectedSignal === 'all' &&
    (!currentSearch || 'macro trends industry capital investment'.includes(currentSearch))
  ) {
    html += renderMacroTrendsCard(data.macroTrends);
  }

  const filteredPapers = (data.papers || []).filter(p =>
    matchesYear(p) && matchesSignal(p) && matchesSearch(p)
  );

  if (filteredPapers.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No research articles match your active filters or search query.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data);
    return;
  }

  const years = [...new Set(filteredPapers.map(p => p.year))].sort((a, b) => b - a);

  years.forEach(year => {
    const yearPapers = filteredPapers.filter(p => p.year === year);
    html += `
      <section class="year-section" id="year-${year}">
        <h3 class="year-heading">
          <span>${year} Research Milestones</span>
          <span class="year-count-badge">${yearPapers.length}</span>
        </h3>
        <div class="articles-stack">
          ${yearPapers.map(paper => renderArticleTile(paper)).join('')}
        </div>
      </section>
    `;
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data);
}

// Render Special Tab 4 (AI-Driven Engineering & Applied R&D)
function renderEnterpriseTab(data) {
  let html = '';
  const items = getTabItems(data);
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
  const latestYearStr = availableYears.length > 0 ? String(availableYears[0]) : '';

  if (
    data.macroTrends &&
    (selectedYear === 'all' || selectedYear === latestYearStr) &&
    selectedSignal === 'all' &&
    (!currentSearch || 'macro trends industry enterprise r&d'.includes(currentSearch))
  ) {
    html += renderMacroTrendsCard(data.macroTrends);
  }

  if (data.pipelineDiagram && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) {
    html += `
      <div class="diagram-container">
        <div class="diagram-title">${escapeHtml(data.pipelineDiagram.title)}</div>
        <div class="diagram-desc">${escapeHtml(data.pipelineDiagram.description)}</div>
        <pre class="diagram-pre">${escapeHtml(data.pipelineDiagram.textualFlow)}</pre>
      </div>
    `;
  }

  const filteredParadigms = (data.paradigms || []).filter(p =>
    matchesYear(p) && matchesSignal(p) && matchesSearch(p)
  );

  if (filteredParadigms.length > 0) {
    const years = [...new Set(filteredParadigms.map(p => p.year))].sort((a, b) => b - a);
    years.forEach(year => {
      const yearItems = filteredParadigms.filter(p => p.year === year);
      html += `
        <section class="year-section">
          <h3 class="year-heading">
            <span>${year} Engineering Paradigms & Practices</span>
            <span class="year-count-badge">${yearItems.length}</span>
          </h3>
          <div class="articles-stack">
            ${yearItems.map(p => renderArticleTile(p)).join('')}
          </div>
        </section>
      `;
    });
  } else {
    html += '<div style="text-align:center; padding: 2.5rem 1rem; color: #64748b;">No engineering paradigms match your active filters or search query.</div>';
  }

  if (data.trendingRoles && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) {
    html += `
      <section class="year-section">
        <h3 class="year-heading">High-Impact Technical Roles in Industry R&D</h3>
        <div class="roles-grid">
          ${data.trendingRoles.map(r => `
            <div class="role-card">
              <div class="role-title">${escapeHtml(r.role)}</div>
              <div class="role-desc">${escapeHtml(r.coreFocus)}</div>
              <div class="role-stack">
                ${r.keyStack.map(s => `<span class="role-stack-item">${escapeHtml(s)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  if (data.emergingStandards && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) {
    html += `
      <section class="year-section">
        <h3 class="year-heading">Emerging Open Standards Shaping the Next Era</h3>
        <div class="roles-grid">
          ${data.emergingStandards.map(s => `
            <div class="role-card">
              <div class="role-title" style="color: var(--accent-blue);">${escapeHtml(s.name)}</div>
              <div style="font-size:0.75rem; color:#94a3b8; font-family:monospace; margin-bottom:0.4rem;">${escapeHtml(s.domain)}</div>
              <div class="role-desc" style="margin-bottom:0;">${escapeHtml(s.description)}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  contentContainer.innerHTML = html;
  attachCardListeners(data);
}

// Render Tab 5: Popular Open-Source Repos & ML Tools (Grouped by Category)
function renderReposTab(data) {
  let html = '';

  if (
    data.macroTrends &&
    selectedCategory === 'all' &&
    selectedSignal === 'all' &&
    (!currentSearch || 'macro trends open source github ecosystem'.includes(currentSearch))
  ) {
    html += renderMacroTrendsCard(data.macroTrends);
  }

  const filteredRepos = (data.repos || []).filter(r =>
    matchesYear(r) && matchesSignal(r) && matchesCategory(r) && matchesSearch(r)
  );

  if (filteredRepos.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No open-source repositories or ML tools match your active filters.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data);
    return;
  }

  const categories = Array.isArray(data.categories) ? data.categories : [];
  categories.forEach(cat => {
    const catRepos = filteredRepos
      .filter(r => r.category === cat.id)
      .sort((a, b) => (b.year - a.year));
    if (catRepos.length === 0) return;

    html += `
      <section class="year-section" id="cat-${escapeHtml(cat.id)}">
        <h3 class="year-heading">
          <span>${escapeHtml(cat.title)}</span>
          <span class="year-count-badge">${catRepos.length}</span>
        </h3>
        <p class="repos-category-desc">${escapeHtml(cat.description)}</p>
        <div class="repos-grid">
          ${catRepos.map(repo => renderRepoTile(repo)).join('')}
        </div>
      </section>
    `;
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data);
}

// Render Tab 6: Top ML & EdgeAI Use Cases (Grouped by Industry Sector)
function renderUseCasesTab(data) {
  let html = '';

  if (
    data.macroTrends &&
    selectedCategory === 'all' &&
    selectedArea === 'all' &&
    selectedSignal === 'all' &&
    (!currentSearch || 'macro trends edgeai ml use cases industry'.includes(currentSearch))
  ) {
    html += renderMacroTrendsCard(data.macroTrends);
  }

  const filteredUseCases = (data.usecases || []).filter(uc =>
    matchesYear(uc) && matchesSignal(uc) && matchesCategory(uc) && matchesArea(uc) && matchesSearch(uc)
  );

  if (filteredUseCases.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No active ML / EdgeAI use cases match your selected sector, area, or search filters.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data);
    return;
  }

  const sectors = Array.isArray(data.categories) ? data.categories : [];
  sectors.forEach(sector => {
    const sectorItems = filteredUseCases
      .filter(uc => uc.category === sector.id)
      .sort((a, b) => Number(b.isRecommended) - Number(a.isRecommended));
    if (sectorItems.length === 0) return;

    html += `
      <section class="year-section" id="sector-${escapeHtml(sector.id)}">
        <h3 class="year-heading">
          <span>${escapeHtml(sector.title)}</span>
          <span class="year-count-badge">${sectorItems.length}</span>
        </h3>
        <p class="repos-category-desc">${escapeHtml(sector.description)}</p>
        <div class="repos-grid">
          ${sectorItems.map(uc => renderUseCaseTile(uc)).join('')}
        </div>
      </section>
    `;
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data);
}

// Render Macro Trends Hero Card
function renderMacroTrendsCard(trends) {
  return `
    <div class="macro-trends-card" data-action="macro-trends">
      <div class="macro-trends-header">
        <div class="macro-trends-title">
          <span>⚡</span>
          <span>${escapeHtml(trends.title)}</span>
        </div>
        <span class="macro-trends-timeframe">${escapeHtml(trends.timeframe)}</span>
      </div>
      <p class="macro-trends-teaser">${escapeHtml(trends.points[0])}</p>
      <span class="click-hint">Click for full executive investment breakdown &rarr;</span>
    </div>
  `;
}

function renderSignalBadges(item) {
  if (!Array.isArray(item.signals) || item.signals.length === 0) return '';
  const badges = item.signals.map(sig => {
    if (sig === 'opensource-model') {
      return '<span class="signal-badge signal-badge--opensource">Open-Source Model</span>';
    }
    if (sig === 'top-researchers') {
      return '<span class="signal-badge signal-badge--researchers">Top Researchers\' Pick</span>';
    }
    if (sig === 'industry-dev-attention') {
      return '<span class="signal-badge signal-badge--attention">Dev & Industry Attention</span>';
    }
    return '';
  }).join('');
  return `<div class="signal-badges-row">${badges}</div>`;
}

// Render Article / Paradigm Tile
function renderArticleTile(item) {
  const badgeHtml = item.isRecommended
    ? `<span class="badge-recommended">★ Recommended by AI</span>`
    : '';

  return `
    <div class="article-tile" data-item-id="${escapeHtml(item.id)}">
      <div class="article-tile-header">
        <h4 class="article-title">${escapeHtml(item.title)}</h4>
        ${badgeHtml}
      </div>
      ${renderSignalBadges(item)}
      <div class="article-authors">${escapeHtml(item.authors || '')}</div>
      <p class="article-teaser">${escapeHtml(item.teaser)}</p>
      <div class="article-footer">
        <div class="tags-list">
          ${item.tags.map(t => `<span class="tag-pill" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</span>`).join('')}
        </div>
        <a href="${escapeHtml(item.paperUrl)}" class="tile-link-out" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
          View Primary Paper &nearr;
        </a>
      </div>
    </div>
  `;
}

// Render Repository / Tool Tile
function renderRepoTile(item) {
  const badgeHtml = item.isRecommended
    ? `<span class="badge-recommended">★ Core Essential</span>`
    : '';

  return `
    <div class="article-tile repo-card" data-item-id="${escapeHtml(item.id)}">
      <div>
        <div class="article-tile-header">
          <h4 class="article-title">${escapeHtml(item.title)}</h4>
          ${badgeHtml}
        </div>
        <div class="repo-meta-row">
          <span class="repo-slug-badge">${escapeHtml(item.repoSlug)}</span>
          <span class="repo-status-badge">${escapeHtml(String(item.year))}–2026 • Active</span>
        </div>
        ${renderSignalBadges(item)}
        <div class="article-authors">${escapeHtml(item.authors || '')}</div>
        <p class="article-teaser">${escapeHtml(item.teaser)}</p>
      </div>
      <div class="article-footer">
        <div class="tags-list">
          ${item.tags.map(t => `<span class="tag-pill" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</span>`).join('')}
        </div>
        <a href="${escapeHtml(item.paperUrl)}" class="tile-link-out" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
          Open GitHub Repo &nearr;
        </a>
      </div>
    </div>
  `;
}

// Render ML / EdgeAI Use Case Tile
function renderUseCaseTile(item) {
  const badgeHtml = item.isRecommended
    ? `<span class="badge-recommended">★ High Adoption</span>`
    : '';

  return `
    <div class="article-tile repo-card" data-item-id="${escapeHtml(item.id)}">
      <div>
        <div class="article-tile-header">
          <h4 class="article-title">${escapeHtml(item.title)}</h4>
          ${badgeHtml}
        </div>
        <div class="repo-meta-row">
          <span class="area-badge">${escapeHtml(item.areaLabel || item.area)}</span>
          <span class="repo-slug-badge">${escapeHtml(item.deploymentMode)}</span>
          <span class="repo-status-badge">Active • ${escapeHtml(String(item.year))}</span>
        </div>
        ${renderSignalBadges(item)}
        <div class="article-authors">${escapeHtml(item.authors || '')}</div>
        <p class="article-teaser">${escapeHtml(item.teaser)}</p>
      </div>
      <div class="article-footer">
        <div class="tags-list">
          ${item.tags.map(t => `<span class="tag-pill" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</span>`).join('')}
        </div>
        <a href="${escapeHtml(item.paperUrl)}" class="tile-link-out" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
          Explore Reference &nearr;
        </a>
      </div>
    </div>
  `;
}

// Attach Event Listeners to Cards & Clickable Tag Pills
function attachCardListeners(data) {
  const macroCard = contentContainer.querySelector('[data-action="macro-trends"]');
  if (macroCard && data.macroTrends) {
    macroCard.addEventListener('click', () => {
      openMacroTrendsModal(data.macroTrends);
    });
  }

  const tiles = contentContainer.querySelectorAll('.article-tile');
  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const id = tile.getAttribute('data-item-id');
      const item = getTabItems(data).find(p => p.id === id);
      if (item) openPaperModal(item);
    });
  });

  contentContainer.querySelectorAll('.tag-pill[data-tag]').forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      const tag = pill.getAttribute('data-tag');
      if (searchInput && tag) {
        searchInput.value = tag;
        currentSearch = tag.toLowerCase();
        refreshFilterBars();
        renderCurrentTab();
      }
    });
  });
}

// Open Macro Trends Modal (with Red Warning)
function openMacroTrendsModal(trends) {
  modalTitle.textContent = trends.title;
  modalMeta.textContent = `Capital Allocation Horizon: ${trends.timeframe}`;

  modalWarningBox.style.display = 'block';
  modalWarningBox.textContent = trends.disclaimer;

  modalPointsList.innerHTML = trends.points.map(pt => `
    <li class="modal-point-item">${escapeHtml(pt)}</li>
  `).join('');

  modalPaperLink.style.display = 'none';
  modalOverlay.classList.add('active');
}

// Open Standard Paper, Repo, or Use Case Modal
function openPaperModal(item) {
  modalTitle.textContent = item.title;
  const metaSuffix = item.repoSlug
    ? ` • ${item.repoSlug}`
    : (item.deploymentMode ? ` • ${item.deploymentMode}` : '');
  modalMeta.textContent = `${item.year} • ${item.authors || ''}${metaSuffix}`;

  modalWarningBox.style.display = 'none';

  modalPointsList.innerHTML = item.summaryPoints.map(pt => {
    const parts = pt.split(': ');
    if (parts.length > 1) {
      return `<li class="modal-point-item"><strong>${escapeHtml(parts[0])}:</strong> ${escapeHtml(parts.slice(1).join(': '))}</li>`;
    }
    return `<li class="modal-point-item">${escapeHtml(pt)}</li>`;
  }).join('');

  if (item.paperUrl) {
    modalPaperLink.style.display = 'inline-flex';
    modalPaperLink.href = item.paperUrl;
    if (item.repoSlug) {
      modalPaperLink.textContent = 'Open Source Repository ↗';
    } else if (item.deploymentMode) {
      modalPaperLink.textContent = 'Open Primary Reference / Repo ↗';
    } else {
      modalPaperLink.textContent = 'Read Original Paper / Documentation ↗';
    }
  } else {
    modalPaperLink.style.display = 'none';
  }

  modalOverlay.classList.add('active');
}

// Close Modal
function closeModal() {
  modalOverlay.classList.remove('active');
}

// Utility: Escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
