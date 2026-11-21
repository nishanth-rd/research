// App State
let currentTab = 'ai';
const cache = {};
let currentSearch = '';
let selectedYear = 'all';

// DOM Elements
const contentContainer = document.getElementById('content-container');
const tabButtons = document.querySelectorAll('.tab-tile');
const searchInput = document.getElementById('search-input');
const yearFilterBar = document.getElementById('year-filter-bar');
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
  enterprise: { file: './data/enterprise.json' }
};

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
      if (searchInput) searchInput.value = '';
      loadTab(currentTab);
    });
  });

  // Search Filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase().trim();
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

// Fetch and Cache Tab Data
async function loadTab(tabId) {
  contentContainer.innerHTML = '<div style="text-align:center; padding: 3rem; color: #94a3b8;">Loading research insights...</div>';

  try {
    if (!cache[tabId]) {
      const response = await fetch(TABS[tabId].file);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      cache[tabId] = await response.json();
    }
    const items = (cache[tabId].papers || []).concat(cache[tabId].paradigms || []);
    const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
    // Default to the latest year available in this tab
    selectedYear = availableYears.length > 0 ? String(availableYears[0]) : 'all';

    renderYearPills();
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

  const items = (data.papers || []).concat(data.paradigms || []);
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

  // Add click listener to pills
  yearFilterBar.querySelectorAll('.year-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedYear = pill.getAttribute('data-year');
      yearFilterBar.querySelectorAll('.year-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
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
  } else {
    renderStandardResearchTab(data);
  }
}

// Render Standard Tabs (AI, Edge, Transport)
function renderStandardResearchTab(data) {
  let html = '';
  const items = (data.papers || []).concat(data.paradigms || []);
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
  const latestYearStr = availableYears.length > 0 ? String(availableYears[0]) : '';

  // 1. Render Macro Trends Card (if no search or search matches, and on 'all' or latest year)
  if (data.macroTrends && (selectedYear === 'all' || selectedYear === latestYearStr) && (!currentSearch || 'macro trends industry capital investment'.includes(currentSearch))) {
    html += renderMacroTrendsCard(data.macroTrends);
  }

  // 2. Filter and Group Papers by Year & Search
  const filteredPapers = (data.papers || []).filter(p => {
    // Year filter
    if (selectedYear !== 'all' && String(p.year) !== selectedYear) {
      return false;
    }
    // Search query filter
    if (!currentSearch) return true;
    const matchTitle = p.title.toLowerCase().includes(currentSearch);
    const matchTeaser = p.teaser.toLowerCase().includes(currentSearch);
    const matchTags = p.tags.some(t => t.toLowerCase().includes(currentSearch));
    const matchAuthors = p.authors.toLowerCase().includes(currentSearch);
    const matchYear = String(p.year).includes(currentSearch);
    return matchTitle || matchTeaser || matchTags || matchAuthors || matchYear;
  });

  if (filteredPapers.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #64748b;">No research articles match your search or year filter.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data);
    return;
  }

  // Group papers by Year in descending order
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
  const items = (data.papers || []).concat(data.paradigms || []);
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
  const latestYearStr = availableYears.length > 0 ? String(availableYears[0]) : '';

  // 1. Macro Trends Card
  if (data.macroTrends && (selectedYear === 'all' || selectedYear === latestYearStr) && (!currentSearch || 'macro trends industry enterprise r&d'.includes(currentSearch))) {
    html += renderMacroTrendsCard(data.macroTrends);
  }

  // 2. Textual Pipeline Diagram (show on 'all' or latest year, and no search query)
  if (data.pipelineDiagram && (selectedYear === 'all' || selectedYear === latestYearStr) && !currentSearch) {
    html += `
      <div class="diagram-container">
        <div class="diagram-title">${escapeHtml(data.pipelineDiagram.title)}</div>
        <div class="diagram-desc">${escapeHtml(data.pipelineDiagram.description)}</div>
        <pre class="diagram-pre">${escapeHtml(data.pipelineDiagram.textualFlow)}</pre>
      </div>
    `;
  }

  // 3. Practitioner Paradigms
  const filteredParadigms = (data.paradigms || []).filter(p => {
    if (selectedYear !== 'all' && String(p.year) !== selectedYear) {
      return false;
    }
    if (!currentSearch) return true;
    const matchTitle = p.title.toLowerCase().includes(currentSearch);
    const matchTeaser = p.teaser.toLowerCase().includes(currentSearch);
    const matchTags = p.tags.some(t => t.toLowerCase().includes(currentSearch));
    return matchTitle || matchTeaser || matchTags;
  });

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
  }

  // 4. Trending Roles in Enterprise R&D
  if (data.trendingRoles && (selectedYear === 'all' || selectedYear === latestYearStr) && !currentSearch) {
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

  // 5. Emerging Industry Standards
  if (data.emergingStandards && (selectedYear === 'all' || selectedYear === latestYearStr) && !currentSearch) {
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
      <div class="article-authors">${escapeHtml(item.authors || '')}</div>
      <p class="article-teaser">${escapeHtml(item.teaser)}</p>
      <div class="article-footer">
        <div class="tags-list">
          ${item.tags.map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
        <a href="${escapeHtml(item.paperUrl)}" class="tile-link-out" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
          View Primary Paper &nearr;
        </a>
      </div>
    </div>
  `;
}

// Attach Event Listeners to Cards
function attachCardListeners(data) {
  // 1. Macro Trends Click
  const macroCard = contentContainer.querySelector('[data-action="macro-trends"]');
  if (macroCard && data.macroTrends) {
    macroCard.addEventListener('click', () => {
      openMacroTrendsModal(data.macroTrends);
    });
  }

  // 2. Article Tiles Click
  const tiles = contentContainer.querySelectorAll('.article-tile');
  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const id = tile.getAttribute('data-item-id');
      const item = (data.papers || []).find(p => p.id === id) || (data.paradigms || []).find(p => p.id === id);
      if (item) openPaperModal(item);
    });
  });
}

// Open Macro Trends Modal (with Red Warning)
function openMacroTrendsModal(trends) {
  modalTitle.textContent = trends.title;
  modalMeta.textContent = `Capital Allocation Horizon: ${trends.timeframe}`;
  
  // Show Red Warning Box
  modalWarningBox.style.display = 'block';
  modalWarningBox.textContent = trends.disclaimer;

  // Render Bullet Points
  modalPointsList.innerHTML = trends.points.map(pt => `
    <li class="modal-point-item">${escapeHtml(pt)}</li>
  `).join('');

  modalPaperLink.style.display = 'none';
  modalOverlay.classList.add('active');
}

// Open Standard Paper Modal
function openPaperModal(item) {
  modalTitle.textContent = item.title;
  modalMeta.textContent = `${item.year} • ${item.authors || ''}`;

  // Hide Red Warning Box for standard papers
  modalWarningBox.style.display = 'none';

  // Render Bullet Points
  modalPointsList.innerHTML = item.summaryPoints.map(pt => {
    // Bold the label prefix if present (e.g. "Core Novelty:")
    const parts = pt.split(': ');
    if (parts.length > 1) {
      return `<li class="modal-point-item"><strong>${escapeHtml(parts[0])}:</strong> ${escapeHtml(parts.slice(1).join(': '))}</li>`;
    }
    return `<li class="modal-point-item">${escapeHtml(pt)}</li>`;
  }).join('');

  // Paper Link
  if (item.paperUrl) {
    modalPaperLink.style.display = 'inline-flex';
    modalPaperLink.href = item.paperUrl;
    modalPaperLink.textContent = 'Read Original Paper / Documentation ↗';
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
