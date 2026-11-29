#!/usr/bin/env node

/**
 * Automated Content Guardrails & Integrity Validator
 * Checks JSON schemas, URL formats, placeholder tokens, duplicate IDs, grouped modal structures,
 * skills credibility, use-case industry citations, and viewing content integrity.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const EXPECTED_TABS = ['ai', 'edge', 'transport', 'enterprise', 'security', 'science', 'repos', 'usecases', 'skills'];
const ALLOWED_SIGNALS = new Set([
  'opensource-model',
  'top-researchers',
  'industry-dev-attention'
]);
const ALLOWED_USECASE_FOCUSES = new Set([
  'edge-ai',
  'ml',
  'ai',
  'industry-future-focus',
  'demanding-use-cases',
  'future-demanding-use-cases'
]);
const ALLOWED_SKILL_FOCUSES = new Set([
  'high-investment',
  'corporate-core',
  'startup-velocity',
  'research-critical',
  'interdisciplinary-bridge'
]);

console.log('🔍 Running Pre-Commit & CI Content Guardrails...\n');

let hasErrors = false;
const globalIds = new Set();

function error(msg) {
  console.error(`❌ [GUARDRAIL ERROR] ${msg}`);
  hasErrors = true;
}

function success(msg) {
  console.log(`✅ ${msg}`);
}

// Prohibited Personal Absolute Paths Guardrail
const PROHIBITED_PATH_PATTERNS = [
  /\/home\/[a-zA-Z0-9_.-]+/i,
  /\/Users\/[a-zA-Z0-9_.-]+/i,
  /[a-zA-Z]:\\[Uu]sers\\[a-zA-Z0-9_.-]+/i,
  /file:\/\/\/(home|Users|[a-zA-Z]:)/i
];

function checkProhibitedPaths(text, context) {
  PROHIBITED_PATH_PATTERNS.forEach(pattern => {
    const match = text.match(pattern);
    if (match) {
      error(`Personal system absolute path detected in ${context}: "${match[0]}". Always use GitHub repo reference (nishanth-rd/research) or relative paths.`);
    }
  });
}

// Prohibited Corporate & Academic Brands in Commit Messages
const PROHIBITED_COMMIT_ENTITIES = [
  'Google', 'Microsoft', 'Meta', 'Apple', 'OpenAI', 'DeepMind', 'NVIDIA', 'Amazon', 'AWS',
  'Princeton', 'MIT', 'Stanford', 'Harvard', 'Berkeley', 'Tsinghua', 'CMU', 'Columbia', 'Cornell'
];

function validateCommitMessage(msg) {
  if (!msg) return;
  checkProhibitedPaths(msg, 'commit message');
  const violated = PROHIBITED_COMMIT_ENTITIES.filter(entity => new RegExp(`\\b${entity}\\b`, 'i').test(msg));
  if (violated.length > 0) {
    error(`Commit message contains highlighted corporate/academic entities: [${violated.join(', ')}]. Keep commit messages vendor-neutral.`);
  } else {
    success(`Commit message verified vendor-neutral: "${msg}"`);
  }
}

// Process CLI flag --check-commit "<msg>"
const checkCommitArgIdx = process.argv.indexOf('--check-commit');
if (checkCommitArgIdx !== -1 && process.argv[checkCommitArgIdx + 1]) {
  validateCommitMessage(process.argv[checkCommitArgIdx + 1]);
}

// 1. Validate Core Viewer Files Exist & Non-Empty
const requiredViewerFiles = [
  'index.html',
  'css/style.css',
  'js/app.js',
  'serve.js',
  'LICENSE',
  'README.md',
  'GEMINI.md',
  'UPDATE.md',
  'scripts/get_remote_time.js',
  '.agents/skills/updatesite/SKILL.md'
];

// Prohibited Placeholder Tokens
const prohibitedTokens = [
  /\bTODO\b/i,
  /\bFIXME\b/i,
  /\bLOREM IPSUM\b/i,
  /\bUNDEFINED\b/i,
  /\[INSERT/i
];

function checkProhibitedTokens(text, context) {
  if (context.endsWith('.js')) {
    checkProhibitedPaths(text, context);
    return;
  }
  prohibitedTokens.forEach(pattern => {
    if (pattern.test(text)) {
      error(`Prohibited placeholder token matching ${pattern} found in ${context}`);
    }
  });
  checkProhibitedPaths(text, context);
}

requiredViewerFiles.forEach(file => {
  const filePath = path.join(ROOT_DIR, file);
  if (!fs.existsSync(filePath)) {
    error(`Required file missing: ${file}`);
  } else {
    const stat = fs.statSync(filePath);
    if (stat.size === 0) {
      error(`Required file is empty: ${file}`);
    } else {
      try {
        const content = fs.readFileSync(filePath, 'utf-8');
        checkProhibitedTokens(content, file);
        checkProhibitedPaths(content, file);
      } catch (e) {
        error(`Failed to read ${file}: ${e.message}`);
      }
    }
  }
});
success('Core viewer files verified.');

// 2. Validate Each Data File in data/
let totalRecordCount = 0;

EXPECTED_TABS.forEach(tabId => {
  const fileName = `${tabId}.json`;
  const filePath = path.join(DATA_DIR, fileName);

  if (!fs.existsSync(filePath)) {
    error(`Missing required data file: data/${fileName}`);
    return;
  }

  let data;
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    checkProhibitedTokens(raw, `data/${fileName}`);
    data = JSON.parse(raw);
  } catch (e) {
    error(`Failed to parse JSON in data/${fileName}: ${e.message}`);
    return;
  }

  // Schema checks
  if (data.tabId !== tabId) {
    error(`data/${fileName} has mismatched tabId "${data.tabId}", expected "${tabId}"`);
  }

  if (!data.tabTitle || typeof data.tabTitle !== 'string') {
    error(`data/${fileName} missing valid tabTitle`);
  }

  // Macro Trends Check (Grouped 5-point sections for 3+ page scroll)
  if (!data.macroTrends) {
    error(`data/${fileName} missing macroTrends object`);
  } else {
    const mt = data.macroTrends;
    if (!mt.title || !mt.timeframe) {
      error(`data/${fileName} macroTrends missing title or timeframe`);
    }
    if (!mt.disclaimer || !mt.disclaimer.includes('AI-Generated')) {
      error(`data/${fileName} macroTrends missing required red AI disclaimer text`);
    }
    if (!Array.isArray(mt.groups) || mt.groups.length < 5) {
      error(`data/${fileName} macroTrends.groups must contain at least 5 grouped sections for long-scroll reading`);
    } else {
      mt.groups.forEach((grp, gIdx) => {
        if (!grp.title || !Array.isArray(grp.points) || grp.points.length !== 5) {
          error(`data/${fileName} macroTrends.groups[${gIdx}] must have a title and exactly 5 points`);
        }
      });
    }
  }

  // Spotlight Concepts Check (Most Happening / Industry-Seek Concepts, 3+ page scroll)
  if (!data.spotlightConcepts) {
    error(`data/${fileName} missing spotlightConcepts object`);
  } else {
    const sc = data.spotlightConcepts;
    if (!sc.title || !sc.timeframe) {
      error(`data/${fileName} spotlightConcepts missing title or timeframe`);
    }
    if (!Array.isArray(sc.groups) || sc.groups.length < 5) {
      error(`data/${fileName} spotlightConcepts.groups must contain at least 5 grouped sections for long-scroll reading`);
    } else {
      sc.groups.forEach((grp, gIdx) => {
        if (!grp.title || !Array.isArray(grp.points) || grp.points.length < 5) {
          error(`data/${fileName} spotlightConcepts.groups[${gIdx}] must have a title and at least 5 points`);
        }
      });
    }
  }

  // Item checks
  const items = (data.papers || [])
    .concat(data.paradigms || [])
    .concat(data.repos || [])
    .concat(data.usecases || [])
    .concat(data.skills || []);
  if (items.length === 0) {
    error(`data/${fileName} contains zero content records`);
  }
  totalRecordCount += items.length;

  const validCategoryIds = new Set(
    Array.isArray(data.categories) ? data.categories.map(c => c.id).filter(Boolean) : []
  );
  const validAreaIds = new Set(
    Array.isArray(data.areas) ? data.areas.map(a => a.id).filter(Boolean) : []
  );

  items.forEach((item, idx) => {
    const prefix = `data/${fileName} item #${idx + 1} (${item.id || 'unknown'})`;

    if (!item.id || typeof item.id !== 'string') {
      error(`${prefix}: missing valid id`);
    } else {
      if (globalIds.has(item.id)) {
        error(`${prefix}: duplicate id detected "${item.id}" across catalogue`);
      }
      globalIds.add(item.id);
    }

    if (!item.title || item.title.trim().length < 3) error(`${prefix}: title too short or missing`);
    if (!Array.isArray(item.tags) || item.tags.length === 0) error(`${prefix}: missing tags array`);
    if (!item.teaser || item.teaser.trim().length < 10) error(`${prefix}: teaser is too short or missing`);

    if (tabId === 'skills') {
      if (!item.category || !validCategoryIds.has(item.category)) {
        error(`${prefix}: skills item missing valid category (arena) matching data.categories`);
      }
      if (!Array.isArray(item.skillFocuses) || item.skillFocuses.length === 0) {
        error(`${prefix}: skills item missing skillFocuses array`);
      } else {
        item.skillFocuses.forEach(sf => {
          if (!ALLOWED_SKILL_FOCUSES.has(sf)) {
            error(`${prefix}: unknown skillFocus "${sf}"`);
          }
        });
      }
      if (!Array.isArray(item.what) || item.what.length === 0) error(`${prefix}: skills item missing what array`);
      if (!Array.isArray(item.why) || item.why.length === 0) error(`${prefix}: skills item missing why array`);
      if (!Array.isArray(item.how) || item.how.length === 0) error(`${prefix}: skills item missing how array`);
      if (!item.workflowDiagram || typeof item.workflowDiagram !== 'string' || !item.workflowDiagram.includes('\n')) {
        error(`${prefix}: skills item missing multi-line vertical workflowDiagram`);
      }
      if (!Array.isArray(item.qa) || item.qa.length < 3) {
        error(`${prefix}: skills item must include at least 3 Q&A entries`);
      } else {
        item.qa.forEach((pair, qIdx) => {
          if (!pair.q || !pair.a) error(`${prefix}: qa[${qIdx}] missing q or a`);
        });
      }
      if (!item.howToLearn || !Array.isArray(item.howToLearn.roadmap) || item.howToLearn.roadmap.length < 2) {
        error(`${prefix}: skills item missing howToLearn.roadmap (>=2 stages)`);
      }
      if (!item.howToLearn || !Array.isArray(item.howToLearn.resources) || item.howToLearn.resources.length === 0) {
        error(`${prefix}: skills item missing howToLearn.resources`);
      } else {
        item.howToLearn.resources.forEach((r, rIdx) => {
          if (!r.title || !r.url || !r.url.startsWith('https://')) {
            error(`${prefix}: howToLearn.resources[${rIdx}] must have title and https:// url`);
          }
        });
      }
      if (!Array.isArray(item.credibleSources) || item.credibleSources.length === 0) {
        error(`${prefix}: skills item missing credibleSources array`);
      } else {
        item.credibleSources.forEach((src, sIdx) => {
          if (!src.name || !src.url || !src.url.startsWith('https://')) {
            error(`${prefix}: credibleSources[${sIdx}] must have name and verified https:// url`);
          }
        });
      }
      return;
    }

    // Standard Research / Paradigm / Repo / Usecase Checks
    const currentMaxYear = Math.max(2030, new Date().getUTCFullYear() + 1);
    if (typeof item.year !== 'number' || item.year < 2015 || item.year > currentMaxYear) {
      error(`${prefix}: invalid year "${item.year}". Must be between 2015 and ${currentMaxYear}.`);
    }

    if (item.signals !== undefined) {
      if (!Array.isArray(item.signals)) {
        error(`${prefix}: signals must be an array`);
      } else {
        item.signals.forEach(sig => {
          if (!ALLOWED_SIGNALS.has(sig)) {
            error(`${prefix}: unknown signal "${sig}"`);
          }
        });
      }
    }

    if (tabId === 'repos') {
      if (!item.category || !validCategoryIds.has(item.category)) {
        error(`${prefix}: repos item missing valid category matching data.categories`);
      }
      if (!item.repoSlug || typeof item.repoSlug !== 'string') {
        error(`${prefix}: repos item missing repoSlug`);
      }
    }

    if (tabId === 'usecases') {
      if (!item.category || !validCategoryIds.has(item.category)) {
        error(`${prefix}: usecases item missing valid category (industry sector) matching data.categories`);
      }
      if (!item.area || !validAreaIds.has(item.area)) {
        error(`${prefix}: usecases item missing valid area matching data.areas`);
      }
      if (!item.deploymentMode || typeof item.deploymentMode !== 'string') {
        error(`${prefix}: usecases item missing deploymentMode`);
      }
      if (!Array.isArray(item.usecaseTypes) || item.usecaseTypes.length === 0) {
        error(`${prefix}: usecases item missing usecaseTypes array`);
      } else {
        item.usecaseTypes.forEach(ut => {
          if (!ALLOWED_USECASE_FOCUSES.has(ut)) {
            error(`${prefix}: unknown usecaseType "${ut}"`);
          }
        });
      }
      if (!Array.isArray(item.citations) || item.citations.length === 0) {
        error(`${prefix}: usecases item missing industry citations array`);
      } else {
        item.citations.forEach((cit, cIdx) => {
          if (!cit.title || !cit.source || !cit.url || !cit.url.startsWith('https://')) {
            error(`${prefix}: citations[${cIdx}] must have title, source, and https:// url`);
          }
        });
      }
    }

    if (!item.paperUrl || !item.paperUrl.startsWith('https://')) {
      error(`${prefix}: paperUrl must be a secure https:// link, found: "${item.paperUrl}"`);
    }
    if (/arxiv\.org\/abs\/.*(1234|0123|2345|3456|4567|5678|6789|7890|8901|9876|1122)/.test(item.paperUrl)) {
      error(`${prefix}: suspicious synthetic/placeholder arXiv link: "${item.paperUrl}"`);
    }

    if (!Array.isArray(item.summaryPoints) || item.summaryPoints.length < 3) {
      error(`${prefix}: summaryPoints must contain at least 3 bullet points`);
    }

    if (!item.groupedSummary || typeof item.groupedSummary !== 'object') {
      error(`${prefix}: missing groupedSummary object`);
    } else {
      const gs = item.groupedSummary;
      ['coreObjective', 'keyOutcomes', 'futureScope', 'importantConcepts', 'whyReadAndLearn'].forEach(field => {
        if (!Array.isArray(gs[field]) || gs[field].length === 0) {
          error(`${prefix}: groupedSummary.${field} must be a non-empty array`);
        }
      });
      if (!gs.architectureDiagram || typeof gs.architectureDiagram !== 'string' || !gs.architectureDiagram.includes('\n')) {
        error(`${prefix}: groupedSummary.architectureDiagram must be a multi-line vertical flow diagram`);
      }
    }
  });

  // Special checks for Tab 4 (Enterprise / Engineering)
  if (tabId === 'enterprise') {
    if (!data.pipelineDiagram || !data.pipelineDiagram.textualFlow || data.pipelineDiagram.textualFlow.length < 50) {
      error('data/enterprise.json missing valid textual pipelineDiagram');
    }
    if (!Array.isArray(data.trendingRoles) || data.trendingRoles.length === 0) {
      error('data/enterprise.json missing trendingRoles');
    }
    if (!Array.isArray(data.emergingStandards) || data.emergingStandards.length === 0) {
      error('data/enterprise.json missing emergingStandards');
    }
  }

  // Special checks for Repos
  if (tabId === 'repos') {
    if (!Array.isArray(data.categories) || data.categories.length === 0) {
      error('data/repos.json missing categories array');
    }
  }

  // Special checks for Use Cases
  if (tabId === 'usecases') {
    if (!Array.isArray(data.categories) || data.categories.length === 0) {
      error('data/usecases.json missing categories (industry sectors) array');
    }
    if (!Array.isArray(data.areas) || data.areas.length === 0) {
      error('data/usecases.json missing areas array');
    }
    if (!Array.isArray(data.usecaseFocuses) || data.usecaseFocuses.length < 6) {
      error('data/usecases.json missing all 6 usecaseFocuses filter definitions');
    }
  }

  // Special checks for Skills
  if (tabId === 'skills') {
    if (!Array.isArray(data.categories) || data.categories.length < 5) {
      error('data/skills.json missing sector/arena categories array');
    }
    if (!Array.isArray(data.skillFocuses) || data.skillFocuses.length < 4) {
      error('data/skills.json missing skillFocuses array');
    }
  }

  success(`data/${fileName} passed all validations (${items.length} records).`);
});

console.log(`\n📊 Total verified catalogue entries across all tabs: ${totalRecordCount}`);

if (totalRecordCount === 0) {
  error('Expected at least 1 verified record across tabs');
}

if (hasErrors) {
  console.error('❌ Guardrail verification FAILED. Please correct errors before committing.\n');
  process.exit(1);
} else {
  console.log('✅ ALL CONTENT & VIEWING GUARDRAILS PASSED SUCCESSFULLY.\n');
  process.exit(0);
}
