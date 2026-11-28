#!/usr/bin/env node

/**
 * Automated Content Guardrails & Integrity Validator
 * Checks JSON schemas, URL formats, placeholder tokens, duplicate IDs, and viewing content integrity.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const EXPECTED_TABS = ['ai', 'edge', 'transport', 'enterprise', 'security', 'science', 'repos', 'usecases'];
const ALLOWED_SIGNALS = new Set([
  'opensource-model',
  'top-researchers',
  'industry-dev-attention'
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

// Prohibited Personal Absolute Paths & Placeholder Tokens
const prohibitedTokens = [
  /\bTODO\b/i,
  /\bFIXME\b/i,
  /\bLOREM IPSUM\b/i,
  /\bUNDEFINED\b/i,
  /\[INSERT/i
];

function checkProhibitedTokens(text, context) {
  // Only check placeholder tokens in content files (markdown/json/html)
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
      // Validate content for prohibited tokens and personal paths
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

// 4. Validate Each Data File in data/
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

  // Macro Trends Check
  if (!data.macroTrends) {
    error(`data/${fileName} missing macroTrends object`);
  } else {
    const mt = data.macroTrends;
    if (!mt.title || !mt.timeframe || !Array.isArray(mt.points) || mt.points.length === 0) {
      error(`data/${fileName} macroTrends has incomplete structure or empty points`);
    }
    if (!mt.disclaimer || !mt.disclaimer.includes('AI-Generated')) {
      error(`data/${fileName} macroTrends missing required red AI disclaimer text`);
    }
  }

  // Item checks (no fixed upper cap per tab)
  const items = (data.papers || [])
    .concat(data.paradigms || [])
    .concat(data.repos || [])
    .concat(data.usecases || []);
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
    const currentMaxYear = Math.max(2030, new Date().getUTCFullYear() + 1);
    if (typeof item.year !== 'number' || item.year < 2015 || item.year > currentMaxYear) {
      error(`${prefix}: invalid year "${item.year}". Must be between 2015 and ${currentMaxYear}.`);
    }
    if (!Array.isArray(item.tags) || item.tags.length === 0) error(`${prefix}: missing tags array`);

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
    }
    
    if (!item.paperUrl || !item.paperUrl.startsWith('https://')) {
      error(`${prefix}: paperUrl must be a secure https:// link, found: "${item.paperUrl}"`);
    }
    if (/arxiv\.org\/abs\/.*(1234|0123|2345|3456|4567|5678|6789|7890|8901|9876|1122)/.test(item.paperUrl)) {
      error(`${prefix}: suspicious synthetic/placeholder arXiv link: "${item.paperUrl}"`);
    }
    
    if (!item.teaser || item.teaser.trim().length < 10) error(`${prefix}: teaser is too short or missing`);
    
    if (!Array.isArray(item.summaryPoints) || item.summaryPoints.length < 3) {
      error(`${prefix}: summaryPoints must contain at least 3 bullet points`);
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

  // Special checks for Tab 5 (Popular Open-Source Repos & ML Tools)
  if (tabId === 'repos') {
    if (!Array.isArray(data.categories) || data.categories.length === 0) {
      error('data/repos.json missing categories array');
    }
  }

  // Special checks for Tab 6 (Top ML & EdgeAI Use Cases)
  if (tabId === 'usecases') {
    if (!Array.isArray(data.categories) || data.categories.length === 0) {
      error('data/usecases.json missing categories (industry sectors) array');
    }
    if (!Array.isArray(data.areas) || data.areas.length === 0) {
      error('data/usecases.json missing areas array');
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
