// App State
let currentTab = 'ai';
const cache = {};
let currentSearch = '';
let selectedYear = 'all';
let selectedSignal = 'all';
let selectedUsecaseFocus = 'all';
let selectedCategory = 'all';
let selectedArea = 'all';
const collapsedSections = {};

// DOM Elements
const contentContainer = document.getElementById('content-container');
const tabButtons = document.querySelectorAll('.tab-tile');
const searchInput = document.getElementById('search-input');
const yearFilterBar = document.getElementById('year-filter-bar');
const signalFilterBar = document.getElementById('signal-filter-bar');
const usecaseFocusBar = document.getElementById('usecase-focus-bar');
const categoryFilterBar = document.getElementById('category-filter-bar');
const areaFilterBar = document.getElementById('area-filter-bar');
const modalOverlay = document.getElementById('modal-overlay');
const modalBox = document.getElementById('modal-box');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalWarningBox = document.getElementById('modal-warning-box');
const modalBody = document.getElementById('modal-body');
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
  usecases: { file: './data/usecases.json' },
  skills: { file: './data/skills.json' }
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
      selectedUsecaseFocus = 'all';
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
    .concat(data.usecases || [])
    .concat(data.skills || []);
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
  const matchSources = Array.isArray(item.credibleSources)
    && item.credibleSources.some(s => (s.name || '').toLowerCase().includes(currentSearch));
  const matchCitations = Array.isArray(item.citations)
    && item.citations.some(c =>
      (c.source || '').toLowerCase().includes(currentSearch)
      || (c.title || '').toLowerCase().includes(currentSearch)
    );
  return (
    matchTitle || matchTeaser || matchTags || matchAuthors
    || matchSlug || matchArea || matchDeploy || matchYear
    || matchSources || matchCitations
  );
}

function matchesSignal(item, signalId = selectedSignal) {
  if (signalId === 'all') return true;
  if (currentTab === 'skills') {
    return Array.isArray(item.skillFocuses) && item.skillFocuses.includes(signalId);
  }
  return Array.isArray(item.signals) && item.signals.includes(signalId);
}

function matchesUsecaseFocus(item, focusId = selectedUsecaseFocus) {
  if (currentTab !== 'usecases' || focusId === 'all') return true;
  return Array.isArray(item.usecaseTypes) && item.usecaseTypes.includes(focusId);
}

function matchesYear(item) {
  if (currentTab === 'skills' || selectedYear === 'all') return true;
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
  renderUsecaseFocusPills();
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
    const availableYears = [...new Set(items.map(p => p.year).filter(Boolean))].sort((a, b) => b - a);

    // Default to All Years on Repos, Use Cases, and Skills tabs, or latest year on research tabs
    selectedYear = (tabId === 'repos' || tabId === 'usecases' || tabId === 'skills')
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

// Render Year Navigation Filter Bar (Hidden on Skills tab)
function renderYearPills() {
  if (!yearFilterBar) return;
  if (currentTab === 'skills') {
    yearFilterBar.style.display = 'none';
    yearFilterBar.innerHTML = '';
    return;
  }

  const data = cache[currentTab];
  if (!data) return;

  yearFilterBar.style.display = 'flex';
  const items = getTabItems(data);
  const availableYears = [...new Set(items.map(p => p.year).filter(Boolean))].sort((a, b) => b - a);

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

// Render Cross-Tab Signal or Skills Demand Filter Bar
function renderSignalPills() {
  if (!signalFilterBar) return;
  const data = cache[currentTab];
  if (!data) return;

  const baseItems = getTabItems(data).filter(item =>
    matchesYear(item) && matchesUsecaseFocus(item) && matchesCategory(item) && matchesArea(item) && matchesSearch(item)
  );

  if (currentTab === 'skills' && Array.isArray(data.skillFocuses)) {
    let html = `<span class="filter-bar-label">Demand:</span>
      <button class="signal-pill ${selectedSignal === 'all' ? 'active' : ''}" data-signal="all" type="button">
        All Skills (${baseItems.length})
      </button>
    `;
    data.skillFocuses.forEach(focus => {
      const count = baseItems.filter(item => matchesSignal(item, focus.id)).length;
      html += `
        <button class="signal-pill ${selectedSignal === focus.id ? 'active' : ''}" data-signal="${escapeHtml(focus.id)}" type="button">
          ${escapeHtml(focus.label)} (${count})
        </button>
      `;
    });
    signalFilterBar.innerHTML = html;
  } else {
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
  }

  signalFilterBar.querySelectorAll('.signal-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedSignal = pill.getAttribute('data-signal');
      signalFilterBar.querySelectorAll('.signal-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderUsecaseFocusPills();
      renderCategoryPills();
      renderAreaPills();
      renderCurrentTab();
    });
  });
}

// Render Use Case Focus Filter Bar (Use Cases Tab Only)
function renderUsecaseFocusPills() {
  if (!usecaseFocusBar) return;
  const data = cache[currentTab];
  if (!data || currentTab !== 'usecases' || !Array.isArray(data.usecaseFocuses)) {
    usecaseFocusBar.style.display = 'none';
    usecaseFocusBar.innerHTML = '';
    return;
  }

  usecaseFocusBar.style.display = 'flex';
  const baseItems = getTabItems(data).filter(item =>
    matchesYear(item) && matchesSignal(item) && matchesCategory(item) && matchesArea(item) && matchesSearch(item)
  );

  let html = `<span class="filter-bar-label">Use Case Type:</span>
    <button class="category-pill ${selectedUsecaseFocus === 'all' ? 'active' : ''}" data-usecase-focus="all" type="button">
      All Use Cases (${baseItems.length})
    </button>
  `;

  data.usecaseFocuses.forEach(focus => {
    const count = baseItems.filter(item => matchesUsecaseFocus(item, focus.id)).length;
    html += `
      <button class="category-pill ${selectedUsecaseFocus === focus.id ? 'active' : ''}" data-usecase-focus="${escapeHtml(focus.id)}" type="button">
        ${escapeHtml(focus.title)} (${count})
      </button>
    `;
  });

  usecaseFocusBar.innerHTML = html;

  usecaseFocusBar.querySelectorAll('.category-pill[data-usecase-focus]').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedUsecaseFocus = pill.getAttribute('data-usecase-focus');
      usecaseFocusBar.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderSignalPills();
      renderCategoryPills();
      renderAreaPills();
      renderCurrentTab();
    });
  });
}

// Render Category / Industry Sector / Skill Arena Filter Bar
function renderCategoryPills() {
  if (!categoryFilterBar) return;
  const data = cache[currentTab];
  if (
    !data
    || (currentTab !== 'repos' && currentTab !== 'usecases' && currentTab !== 'skills')
    || !Array.isArray(data.categories)
  ) {
    categoryFilterBar.style.display = 'none';
    categoryFilterBar.innerHTML = '';
    return;
  }

  categoryFilterBar.style.display = 'flex';
  const baseItems = getTabItems(data).filter(item =>
    matchesYear(item) && matchesSignal(item) && matchesUsecaseFocus(item) && matchesArea(item) && matchesSearch(item)
  );

  let label = 'Group:';
  let allLabel = 'All Categories';
  if (currentTab === 'usecases') {
    label = 'Sector:';
    allLabel = 'All Sectors';
  } else if (currentTab === 'skills') {
    label = 'Arena:';
    allLabel = 'All Arenas';
  }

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
      renderUsecaseFocusPills();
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
    matchesYear(item) && matchesSignal(item) && matchesUsecaseFocus(item) && matchesCategory(item) && matchesSearch(item)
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
      renderUsecaseFocusPills();
      renderCategoryPills();
      renderCurrentTab();
    });
  });
}

// Collapse / Expand Helpers
function getSectionStorageKey(sectionId) {
  return `${currentTab}::${sectionId}`;
}

function isSectionCollapsed(sectionId, groupIndex) {
  if (currentSearch !== '') return false;
  const key = getSectionStorageKey(sectionId);
  if (Object.prototype.hasOwnProperty.call(collapsedSections, key)) {
    return collapsedSections[key];
  }
  // Keep first 3 groups expanded, later groups collapsed by default
  return groupIndex >= 3;
}

function renderSectionToolbar(sectionIds) {
  if (!sectionIds || sectionIds.length < 2) return '';
  return `
    <div class="section-toolbar">
      <span class="section-toolbar-info">
        Showing ${sectionIds.length} topic groups (first 3 expanded by default)
      </span>
      <div class="section-toolbar-actions">
        <button class="toolbar-btn" type="button" data-toolbar-action="expand-all">Expand All</button>
        <button class="toolbar-btn" type="button" data-toolbar-action="collapse-all">Collapse All</button>
      </div>
    </div>
  `;
}

function renderCollapsibleSection({ sectionId, title, count, subtitleHtml = '', bodyHtml, groupIndex }) {
  const collapsed = isSectionCollapsed(sectionId, groupIndex);
  const countHtml = count !== null && count !== undefined
    ? `<span class="year-count-badge">${count}</span>`
    : '';
  const btnText = collapsed ? '▸ Expand' : '▾ Collapse';

  return `
    <section class="year-section" id="sec-${escapeHtml(sectionId)}">
      <h3 class="year-heading year-heading--collapsible" data-section-toggle="${escapeHtml(sectionId)}" aria-expanded="${!collapsed}">
        <span>${escapeHtml(title)}</span>
        ${countHtml}
        <button class="section-collapse-btn" type="button" aria-label="Toggle ${escapeHtml(title)}">
          ${btnText}
        </button>
      </h3>
      <div class="section-body ${collapsed ? 'collapsed' : ''}" data-section-body="${escapeHtml(sectionId)}">
        ${subtitleHtml}
        ${bodyHtml}
      </div>
    </section>
  `;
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
  } else if (currentTab === 'skills') {
    renderSkillsTab(data);
  } else {
    renderStandardResearchTab(data);
  }
}

// Render Hero Cards (Macro Trends + Most Happening & Industry-Seek Concepts)
function renderHeroCards(data, latestYearStr = '') {
  const showByFilter =
    selectedSignal === 'all'
    && selectedUsecaseFocus === 'all'
    && selectedCategory === 'all'
    && selectedArea === 'all'
    && (
      currentTab === 'repos'
      || currentTab === 'usecases'
      || currentTab === 'skills'
      || selectedYear === 'all'
      || selectedYear === latestYearStr
    );

  if (!showByFilter && !currentSearch) return '';

  const cards = [];
  if (
    data.macroTrends
    && (!currentSearch || `${data.macroTrends.title} ${data.macroTrends.teaser || ''} macro trends capital investment`.toLowerCase().includes(currentSearch))
  ) {
    cards.push(renderMacroTrendsCard(data.macroTrends));
  }

  if (
    data.spotlightConcepts
    && (!currentSearch || `${data.spotlightConcepts.title} ${data.spotlightConcepts.teaser || ''} happening concepts learn grow`.toLowerCase().includes(currentSearch))
  ) {
    cards.push(renderSpotlightConceptsCard(data.spotlightConcepts));
  }

  if (cards.length === 0) return '';
  return `<div class="hero-cards-grid">${cards.join('')}</div>`;
}

// Render Standard Tabs (AI, Edge, Transport, Security, Science)
function renderStandardResearchTab(data) {
  const items = getTabItems(data);
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
  const latestYearStr = availableYears.length > 0 ? String(availableYears[0]) : '';

  let html = renderHeroCards(data, latestYearStr);

  const filteredPapers = (data.papers || []).filter(p =>
    matchesYear(p) && matchesSignal(p) && matchesSearch(p)
  );

  if (filteredPapers.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No research articles match your active filters or search query.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data, []);
    return;
  }

  const years = [...new Set(filteredPapers.map(p => p.year))].sort((a, b) => b - a);
  const sectionIds = years.map(y => `year-${y}`);
  html += renderSectionToolbar(sectionIds);

  years.forEach((year, idx) => {
    const yearPapers = filteredPapers.filter(p => p.year === year);
    html += renderCollapsibleSection({
      sectionId: `year-${year}`,
      title: `${year} Research Milestones`,
      count: yearPapers.length,
      bodyHtml: `<div class="articles-stack">${yearPapers.map(paper => renderArticleTile(paper)).join('')}</div>`,
      groupIndex: idx
    });
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data, sectionIds);
}

// Render Enterprise Tab (AI-Driven Engineering & Applied R&D)
function renderEnterpriseTab(data) {
  const items = getTabItems(data);
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
  const latestYearStr = availableYears.length > 0 ? String(availableYears[0]) : '';

  let html = renderHeroCards(data, latestYearStr);

  const sections = [];
  let groupIndex = 0;

  if (data.pipelineDiagram && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) {
    const id = 'enterprise-pipeline';
    sections.push(id);
    html += renderCollapsibleSection({
      sectionId: id,
      title: data.pipelineDiagram.title,
      count: null,
      bodyHtml: `
        <div class="diagram-container" style="margin-bottom:0;">
          <div class="diagram-desc">${escapeHtml(data.pipelineDiagram.description)}</div>
          <pre class="diagram-pre">${escapeHtml(data.pipelineDiagram.textualFlow)}</pre>
        </div>
      `,
      groupIndex: groupIndex++
    });
  }

  const filteredParadigms = (data.paradigms || []).filter(p =>
    matchesYear(p) && matchesSignal(p) && matchesSearch(p)
  );

  if (filteredParadigms.length > 0) {
    const years = [...new Set(filteredParadigms.map(p => p.year))].sort((a, b) => b - a);
    const yearIds = years.map(y => `ent-year-${y}`);
    const extraIds = [];
    if (data.trendingRoles && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) extraIds.push('ent-roles');
    if (data.emergingStandards && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) extraIds.push('ent-standards');

    const allIds = sections.concat(yearIds, extraIds);
    // Prepend toolbar right after hero cards when multiple sections exist
    const toolbarHtml = renderSectionToolbar(allIds);
    if (toolbarHtml && sections.length === 0) {
      html += toolbarHtml;
    }

    years.forEach(year => {
      const yearItems = filteredParadigms.filter(p => p.year === year);
      const id = `ent-year-${year}`;
      sections.push(id);
      html += renderCollapsibleSection({
        sectionId: id,
        title: `${year} Engineering Paradigms & Practices`,
        count: yearItems.length,
        bodyHtml: `<div class="articles-stack">${yearItems.map(p => renderArticleTile(p)).join('')}</div>`,
        groupIndex: groupIndex++
      });
    });
  } else {
    html += '<div style="text-align:center; padding: 2.5rem 1rem; color: #64748b;">No engineering paradigms match your active filters or search query.</div>';
  }

  if (data.trendingRoles && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) {
    const id = 'ent-roles';
    sections.push(id);
    html += renderCollapsibleSection({
      sectionId: id,
      title: 'High-Impact Technical Roles in Industry R&D',
      count: data.trendingRoles.length,
      bodyHtml: `
        <div class="roles-grid" style="margin-bottom:0;">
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
      `,
      groupIndex: groupIndex++
    });
  }

  if (data.emergingStandards && (selectedYear === 'all' || selectedYear === latestYearStr) && selectedSignal === 'all' && !currentSearch) {
    const id = 'ent-standards';
    sections.push(id);
    html += renderCollapsibleSection({
      sectionId: id,
      title: 'Emerging Open Standards Shaping the Next Era',
      count: data.emergingStandards.length,
      bodyHtml: `
        <div class="roles-grid" style="margin-bottom:0;">
          ${data.emergingStandards.map(s => `
            <div class="role-card">
              <div class="role-title" style="color: var(--accent-blue);">${escapeHtml(s.name)}</div>
              <div style="font-size:0.75rem; color:#94a3b8; font-family:monospace; margin-bottom:0.4rem;">${escapeHtml(s.domain)}</div>
              <div class="role-desc" style="margin-bottom:0;">${escapeHtml(s.description)}</div>
            </div>
          `).join('')}
        </div>
      `,
      groupIndex: groupIndex++
    });
  }

  contentContainer.innerHTML = html;
  attachCardListeners(data, sections);
}

// Render Popular Open-Source Repos & ML Tools (Grouped by Category)
function renderReposTab(data) {
  let html = renderHeroCards(data);

  const filteredRepos = (data.repos || []).filter(r =>
    matchesYear(r) && matchesSignal(r) && matchesCategory(r) && matchesSearch(r)
  );

  if (filteredRepos.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No open-source repositories or ML tools match your active filters.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data, []);
    return;
  }

  const categories = Array.isArray(data.categories) ? data.categories : [];
  const activeCats = categories.filter(cat => filteredRepos.some(r => r.category === cat.id));
  const sectionIds = activeCats.map(cat => `cat-${cat.id}`);
  html += renderSectionToolbar(sectionIds);

  activeCats.forEach((cat, idx) => {
    const catRepos = filteredRepos
      .filter(r => r.category === cat.id)
      .sort((a, b) => (b.year - a.year));

    html += renderCollapsibleSection({
      sectionId: `cat-${cat.id}`,
      title: cat.title,
      count: catRepos.length,
      subtitleHtml: `<p class="repos-category-desc">${escapeHtml(cat.description)}</p>`,
      bodyHtml: `<div class="repos-grid">${catRepos.map(repo => renderRepoTile(repo)).join('')}</div>`,
      groupIndex: idx
    });
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data, sectionIds);
}

// Render Top AI, ML & EdgeAI Use Cases (Grouped by Industry Sector)
function renderUseCasesTab(data) {
  let html = renderHeroCards(data);

  const filteredUseCases = (data.usecases || []).filter(uc =>
    matchesYear(uc)
    && matchesSignal(uc)
    && matchesUsecaseFocus(uc)
    && matchesCategory(uc)
    && matchesArea(uc)
    && matchesSearch(uc)
  );

  if (filteredUseCases.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No AI / ML / EdgeAI use cases match your selected filters or search query.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data, []);
    return;
  }

  const sectors = Array.isArray(data.categories) ? data.categories : [];
  const activeSectors = sectors.filter(s => filteredUseCases.some(uc => uc.category === s.id));
  const sectionIds = activeSectors.map(s => `sector-${s.id}`);
  html += renderSectionToolbar(sectionIds);

  activeSectors.forEach((sector, idx) => {
    const sectorItems = filteredUseCases
      .filter(uc => uc.category === sector.id)
      .sort((a, b) => Number(b.isRecommended) - Number(a.isRecommended));

    html += renderCollapsibleSection({
      sectionId: `sector-${sector.id}`,
      title: sector.title,
      count: sectorItems.length,
      subtitleHtml: `<p class="repos-category-desc">${escapeHtml(sector.description)}</p>`,
      bodyHtml: `<div class="repos-grid">${sectorItems.map(uc => renderUseCaseTile(uc)).join('')}</div>`,
      groupIndex: idx
    });
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data, sectionIds);
}

// Render Most Demanding Skills Tab (Grouped by Sector / Arena)
function renderSkillsTab(data) {
  let html = renderHeroCards(data);

  const filteredSkills = (data.skills || []).filter(sk =>
    matchesSignal(sk) && matchesCategory(sk) && matchesSearch(sk)
  );

  if (filteredSkills.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No demanding skills match your selected arena, demand filter, or search query.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data, []);
    return;
  }

  const arenas = Array.isArray(data.categories) ? data.categories : [];
  const activeArenas = arenas.filter(a => filteredSkills.some(sk => sk.category === a.id));
  const sectionIds = activeArenas.map(a => `arena-${a.id}`);
  html += renderSectionToolbar(sectionIds);

  activeArenas.forEach((arena, idx) => {
    const arenaSkills = filteredSkills
      .filter(sk => sk.category === arena.id)
      .sort((a, b) => Number(b.isRecommended) - Number(a.isRecommended));

    html += renderCollapsibleSection({
      sectionId: `arena-${arena.id}`,
      title: arena.title,
      count: arenaSkills.length,
      subtitleHtml: `<p class="repos-category-desc">${escapeHtml(arena.description)}</p>`,
      bodyHtml: `<div class="repos-grid">${arenaSkills.map(sk => renderSkillTile(sk)).join('')}</div>`,
      groupIndex: idx
    });
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data, sectionIds);
}

// Render Macro Trends Hero Card
function renderMacroTrendsCard(trends) {
  const previewText = trends.teaser
    || (Array.isArray(trends.groups) && trends.groups[0]?.points?.[0])
    || (Array.isArray(trends.points) && trends.points[0])
    || '';

  return `
    <div class="macro-trends-card" data-action="macro-trends">
      <div>
        <div class="macro-trends-header">
          <div class="macro-trends-title">
            <span>⚡</span>
            <span>${escapeHtml(trends.title)}</span>
          </div>
          <span class="macro-trends-timeframe">${escapeHtml(trends.timeframe)}</span>
        </div>
        <p class="macro-trends-teaser">${escapeHtml(previewText)}</p>
      </div>
      <span class="click-hint">Open full grouped scroll analysis (3+ pages) &rarr;</span>
    </div>
  `;
}

// Render Most Happening & Industry-Seek Concepts Hero Card
function renderSpotlightConceptsCard(concepts) {
  const previewText = concepts.teaser
    || (Array.isArray(concepts.groups) && concepts.groups[0]?.points?.[0])
    || '';

  return `
    <div class="spotlight-concepts-card" data-action="spotlight-concepts">
      <div>
        <div class="macro-trends-header">
          <div class="macro-trends-title">
            <span>🔥</span>
            <span>${escapeHtml(concepts.title)}</span>
          </div>
          <span class="macro-trends-timeframe">${escapeHtml(concepts.timeframe)}</span>
        </div>
        <p class="macro-trends-teaser">${escapeHtml(previewText)}</p>
      </div>
      <span class="click-hint">Explore happening concepts to learn & grow (3+ pages) &rarr;</span>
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

// Render ML / AI / EdgeAI Use Case Tile
function renderUseCaseTile(item) {
  const badgeHtml = item.isRecommended
    ? `<span class="badge-recommended">★ High Adoption</span>`
    : '';
  const citationCount = Array.isArray(item.citations) ? item.citations.length : 0;
  const citationBadge = citationCount > 0
    ? `<span class="citation-count-badge">📄 ${citationCount} Industry Ref${citationCount > 1 ? 's' : ''}</span>`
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
          ${citationBadge}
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

// Render Demanding Skill Tile (Non-Paper Concept/Skill Card)
function renderSkillTile(item) {
  const badgeHtml = item.isRecommended
    ? `<span class="badge-recommended">★ High-Investment Priority</span>`
    : '';

  const focusBadges = (item.skillFocuses || []).slice(0, 3).map(f => {
    const labelMap = {
      'high-investment': 'High Investment',
      'corporate-core': 'Corporate Core',
      'startup-velocity': 'Startup Velocity',
      'research-critical': 'Research Critical',
      'interdisciplinary-bridge': 'Interdisciplinary'
    };
    return `<span class="area-badge">${escapeHtml(labelMap[f] || f)}</span>`;
  }).join('');

  const sourceNames = Array.isArray(item.credibleSources)
    ? item.credibleSources.slice(0, 3).map(s => s.name).join(' • ')
    : '';

  return `
    <div class="article-tile repo-card skill-tile" data-item-id="${escapeHtml(item.id)}">
      <div>
        <div class="article-tile-header">
          <h4 class="article-title">${escapeHtml(item.title)}</h4>
          ${badgeHtml}
        </div>
        <div class="repo-meta-row">
          ${focusBadges}
        </div>
        ${sourceNames ? `<div class="skill-sources-line">Credible Sources: ${escapeHtml(sourceNames)}</div>` : ''}
        <p class="article-teaser">${escapeHtml(item.teaser)}</p>
      </div>
      <div class="article-footer">
        <div class="tags-list">
          ${item.tags.map(t => `<span class="tag-pill" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</span>`).join('')}
        </div>
        <span class="tile-link-out">What • Why • How • Q&amp;A • Learn &rarr;</span>
      </div>
    </div>
  `;
}

// Attach Event Listeners to Cards, Collapsible Headers, Toolbar & Tag Pills
function attachCardListeners(data, sectionIds = []) {
  const macroCard = contentContainer.querySelector('[data-action="macro-trends"]');
  if (macroCard && data.macroTrends) {
    macroCard.addEventListener('click', () => {
      openLongScrollModal(data.macroTrends, { isMacroTrends: true });
    });
  }

  const spotlightCard = contentContainer.querySelector('[data-action="spotlight-concepts"]');
  if (spotlightCard && data.spotlightConcepts) {
    spotlightCard.addEventListener('click', () => {
      openLongScrollModal(data.spotlightConcepts, { isMacroTrends: false });
    });
  }

  const tiles = contentContainer.querySelectorAll('.article-tile');
  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const id = tile.getAttribute('data-item-id');
      const item = getTabItems(data).find(p => p.id === id);
      if (!item) return;
      if (currentTab === 'skills') {
        openSkillModal(item);
      } else {
        openPaperModal(item);
      }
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

  // Per-Header Collapse / Expand Toggle
  contentContainer.querySelectorAll('[data-section-toggle]').forEach(heading => {
    heading.addEventListener('click', () => {
      const sectionId = heading.getAttribute('data-section-toggle');
      const body = contentContainer.querySelector(`[data-section-body="${sectionId}"]`);
      const btn = heading.querySelector('.section-collapse-btn');
      if (!body) return;

      const willCollapse = !body.classList.contains('collapsed');
      collapsedSections[getSectionStorageKey(sectionId)] = willCollapse;
      body.classList.toggle('collapsed', willCollapse);
      heading.setAttribute('aria-expanded', String(!willCollapse));
      if (btn) btn.textContent = willCollapse ? '▸ Expand' : '▾ Collapse';
    });
  });

  // Expand All / Collapse All Toolbar Actions
  contentContainer.querySelectorAll('[data-toolbar-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-toolbar-action');
      const collapseAll = action === 'collapse-all';
      sectionIds.forEach(sectionId => {
        collapsedSections[getSectionStorageKey(sectionId)] = collapseAll;
        const body = contentContainer.querySelector(`[data-section-body="${sectionId}"]`);
        const heading = contentContainer.querySelector(`[data-section-toggle="${sectionId}"]`);
        const toggleBtn = heading ? heading.querySelector('.section-collapse-btn') : null;
        if (body) body.classList.toggle('collapsed', collapseAll);
        if (heading) heading.setAttribute('aria-expanded', String(!collapseAll));
        if (toggleBtn) toggleBtn.textContent = collapseAll ? '▸ Expand' : '▾ Collapse';
      });
    });
  });
}

// Helper to Format Bullet Points with Bold Prefix
function renderFormattedPoints(points) {
  if (!Array.isArray(points) || points.length === 0) return '';
  return `
    <ul class="modal-points-list">
      ${points.map(pt => {
        const idx = pt.indexOf(': ');
        if (idx > 0 && idx < 80) {
          const prefix = pt.slice(0, idx);
          const rest = pt.slice(idx + 2);
          return `<li class="modal-point-item"><strong>${escapeHtml(prefix)}:</strong> ${escapeHtml(rest)}</li>`;
        }
        return `<li class="modal-point-item">${escapeHtml(pt)}</li>`;
      }).join('')}
    </ul>
  `;
}

// Open Long-Scroll Modal (Macro Trends & Spotlight Concepts)
function openLongScrollModal(payload, { isMacroTrends }) {
  modalBox.classList.add('modal-box--long');
  modalTitle.textContent = payload.title;
  modalMeta.textContent = isMacroTrends
    ? `Capital & Industry Horizon: ${payload.timeframe}`
    : `Learning & Attention Horizon: ${payload.timeframe}`;

  if (isMacroTrends && payload.disclaimer) {
    modalWarningBox.style.display = 'block';
    modalWarningBox.textContent = payload.disclaimer;
  } else {
    modalWarningBox.style.display = 'none';
  }

  if (Array.isArray(payload.groups) && payload.groups.length > 0) {
    const totalPoints = payload.groups.reduce((acc, g) => acc + (g.points ? g.points.length : 0), 0);
    const navHtml = payload.groups.map((grp, idx) => `
      <button class="modal-scroll-jump" type="button" data-jump-target="modal-group-${idx}">
        ${escapeHtml(grp.title)}
      </button>
    `).join('');

    const groupsHtml = payload.groups.map((grp, idx) => {
      const subText = grp.summary || grp.whyLearn || '';
      return `
        <section class="modal-group-card" id="modal-group-${idx}">
          <h4 class="modal-group-title">${escapeHtml(grp.title)}</h4>
          ${subText ? `<p class="modal-group-summary">${escapeHtml(subText)}</p>` : ''}
          ${renderFormattedPoints(grp.points)}
        </section>
      `;
    }).join('');

    modalBody.innerHTML = `
      <div class="modal-scroll-hint">
        <span>📜 Long-Form Scroll Read • ${payload.groups.length} Grouped Sections • ${totalPoints} Insights</span>
        <span>Scroll vertically to read all groups</span>
      </div>
      <div class="modal-scroll-nav">${navHtml}</div>
      ${groupsHtml}
    `;

    modalBody.querySelectorAll('[data-jump-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-jump-target'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  } else {
    modalBody.innerHTML = renderFormattedPoints(payload.points || []);
  }

  modalPaperLink.style.display = 'none';
  modalOverlay.classList.add('active');
  modalBox.scrollTop = 0;
}

// Open Standard Paper, Paradigm, Repo, or Use Case Modal
function openPaperModal(item) {
  modalBox.classList.remove('modal-box--long');
  modalTitle.textContent = item.title;
  const metaSuffix = item.repoSlug
    ? ` • ${item.repoSlug}`
    : (item.deploymentMode ? ` • ${item.deploymentMode}` : '');
  modalMeta.textContent = `${item.year} • ${item.authors || ''}${metaSuffix}`;
  modalWarningBox.style.display = 'none';

  let bodyHtml = '';

  if (item.groupedSummary) {
    const gs = item.groupedSummary;
    const sections = [
      { key: 'coreObjective', title: '🎯 Core Objective', cls: 'objective', points: gs.coreObjective },
      { key: 'keyOutcomes', title: '📊 Outcomes & Empirical Results', cls: 'outcomes', points: gs.keyOutcomes },
      { key: 'futureScope', title: '🔭 Future Scope of Research', cls: 'future', points: gs.futureScope },
      { key: 'importantConcepts', title: '🧩 Important Concepts Used', cls: 'concepts', points: gs.importantConcepts }
    ];

    sections.forEach(sec => {
      if (Array.isArray(sec.points) && sec.points.length > 0) {
        bodyHtml += `
          <div class="modal-section-block modal-section-block--${sec.cls}">
            <div class="modal-section-heading">${sec.title}</div>
            ${renderFormattedPoints(sec.points)}
          </div>
        `;
      }
    });

    if (gs.architectureDiagram) {
      bodyHtml += `
        <div class="modal-section-block modal-section-block--architecture">
          <div class="modal-section-heading">🏗️ Core Architecture / Design (Vertical Flow)</div>
          <div class="modal-diagram-scroll">
            <pre class="diagram-pre">${escapeHtml(gs.architectureDiagram)}</pre>
          </div>
          <div class="diagram-scroll-hint">↕ Vertical scroll diagram — inspect layers top-to-bottom</div>
        </div>
      `;
    }

    if (Array.isArray(gs.whyReadAndLearn) && gs.whyReadAndLearn.length > 0) {
      bodyHtml += `
        <div class="modal-section-block modal-section-block--why">
          <div class="modal-section-heading">💡 Why Read &amp; Learn This</div>
          ${renderFormattedPoints(gs.whyReadAndLearn)}
        </div>
      `;
    }
  } else {
    bodyHtml = renderFormattedPoints(item.summaryPoints || []);
  }

  // Citations apply ONLY to the Use Cases tab
  if (currentTab === 'usecases' && Array.isArray(item.citations) && item.citations.length > 0) {
    bodyHtml += `
      <div class="modal-section-block modal-section-block--citations">
        <div class="modal-section-heading">📚 Cited Industry Articles &amp; Whitepapers</div>
        <div class="citations-list">
          ${item.citations.map(cit => `
            <div class="citation-card">
              <div>
                <div class="citation-title">${escapeHtml(cit.title)}</div>
                <div class="citation-meta-row">
                  <span class="citation-type-badge">${escapeHtml(cit.type || 'Industry Article')}</span>
                  <span>${escapeHtml(cit.source)}</span>
                  ${cit.year ? `<span>• ${escapeHtml(String(cit.year))}</span>` : ''}
                </div>
              </div>
              <a href="${escapeHtml(cit.url)}" class="tile-link-out" target="_blank" rel="noopener noreferrer">
                Read Reference &nearr;
              </a>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = bodyHtml;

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
  modalBox.scrollTop = 0;
}

// Open Demanding Skill Modal (What, Why, How, Q&A, How to Learn, Credible Sources)
function openSkillModal(item) {
  modalBox.classList.remove('modal-box--long');
  modalTitle.textContent = item.title;
  const arenaLabel = (cache.skills?.categories || []).find(c => c.id === item.category)?.title || item.category;
  modalMeta.textContent = `Skill & Capability Domain • ${arenaLabel}`;
  modalWarningBox.style.display = 'none';

  let bodyHtml = '';

  if (Array.isArray(item.what) && item.what.length > 0) {
    bodyHtml += `
      <div class="modal-section-block modal-section-block--objective">
        <div class="modal-section-heading">📘 What It Is</div>
        ${renderFormattedPoints(item.what)}
      </div>
    `;
  }

  if (Array.isArray(item.why) && item.why.length > 0) {
    bodyHtml += `
      <div class="modal-section-block modal-section-block--outcomes">
        <div class="modal-section-heading">📈 Why Industry, Startups &amp; Labs Demand It</div>
        ${renderFormattedPoints(item.why)}
      </div>
    `;
  }

  if (Array.isArray(item.how) && item.how.length > 0) {
    bodyHtml += `
      <div class="modal-section-block modal-section-block--architecture">
        <div class="modal-section-heading">⚙️ How It Is Applied in Practice</div>
        ${renderFormattedPoints(item.how)}
        ${item.workflowDiagram ? `
          <div class="modal-diagram-scroll" style="margin-top:0.75rem;">
            <pre class="diagram-pre">${escapeHtml(item.workflowDiagram)}</pre>
          </div>
          <div class="diagram-scroll-hint">↕ Vertical workflow — inspect execution stages top-to-bottom</div>
        ` : ''}
      </div>
    `;
  }

  if (Array.isArray(item.qa) && item.qa.length > 0) {
    bodyHtml += `
      <div class="modal-section-block modal-section-block--qa">
        <div class="modal-section-heading">❓ Essential Questions &amp; Answers</div>
        <div class="qa-list">
          ${item.qa.map((pair, idx) => `
            <div class="qa-item">
              <div class="qa-question">Q${idx + 1}. ${escapeHtml(pair.q)}</div>
              <div class="qa-answer">${escapeHtml(pair.a)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (item.howToLearn) {
    const roadmap = Array.isArray(item.howToLearn.roadmap) ? item.howToLearn.roadmap : [];
    const resources = Array.isArray(item.howToLearn.resources) ? item.howToLearn.resources : [];
    bodyHtml += `
      <div class="modal-section-block modal-section-block--learn">
        <div class="modal-section-heading">🧭 How to Learn This Skill</div>
        <div class="learning-roadmap">
          ${roadmap.map(step => `<div class="learning-stage">${escapeHtml(step)}</div>`).join('')}
        </div>
        ${resources.length > 0 ? `
          <div class="resource-links-row">
            ${resources.map(res => `
              <a href="${escapeHtml(res.url)}" class="resource-chip" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(res.title)} &nearr;
              </a>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  if (Array.isArray(item.credibleSources) && item.credibleSources.length > 0) {
    bodyHtml += `
      <div class="modal-section-block modal-section-block--sources">
        <div class="modal-section-heading">🏛️ Credible Sources &amp; Workforce Benchmarks</div>
        <div class="credible-sources-list">
          ${item.credibleSources.map(src => `
            <div class="credible-source-item">
              <span><strong>${escapeHtml(src.name)}</strong> — ${escapeHtml(src.note || '')}</span>
              <a href="${escapeHtml(src.url)}" class="tile-link-out" target="_blank" rel="noopener noreferrer">
                Verify Source &nearr;
              </a>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = bodyHtml;
  modalPaperLink.style.display = 'none';
  modalOverlay.classList.add('active');
  modalBox.scrollTop = 0;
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
