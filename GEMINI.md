# Repository Runbook & Operational Guidelines

## Overview
This repository hosts the **Research & Systems Pulse** static knowledge portal, published at `https://nishanth-rd.github.io/research/`.

---

## Architecture & Directory Layout

The application separates the static user interface from content data to optimize update speed and conserve tokens:

* `index.html` - Static application shell, header, tabs, search, and modal container.
* `css/style.css` - Visual styling, typography, responsive rules, and theme variables.
* `js/app.js` - Data loader, search filtering, and modal interaction logic.
* `serve.js` - Zero-dependency local development server (`node serve.js`).
* `validate.js` - Automated schema, content quality, and placeholder guardrail auditor.
* `data/ai.json` - Artificial Intelligence & Foundations research entries.
* `data/edge.json` - Edge Computing & Micro-Inference research entries.
* `data/transport.json` - Intelligent Transportation & Autonomous Mobility entries.
* `data/enterprise.json` - AI-driven engineering practices, SDD paradigms, and roles.
* `.github/workflows/deploy.yml` - Automated GitHub Pages deployment pipeline with CI test gate.

---

## Single-Turn Update Protocol

When requested to add or update research records, execute these steps in a single turn:

### 1. Select Target Data File
* AI / LLM / Foundations $\rightarrow$ `data/ai.json`
* Edge / Quantization / Silicon $\rightarrow$ `data/edge.json`
* Transportation / Sensors / Autonomy $\rightarrow$ `data/transport.json`
* Engineering / SDD / Workflows $\rightarrow$ `data/enterprise.json`

### 2. Record Schema
Append the new record to the appropriate year grouping using this structure:

```json
{
  "id": "short-slug-id",
  "year": 2026,
  "title": "Clear Technical Title",
  "authors": "Primary Researchers / Institution",
  "tags": ["Tag1", "Tag2"],
  "paperUrl": "https://arxiv.org/abs/...",
  "isRecommended": true,
  "teaser": "One sentence summary describing practical significance.",
  "summaryPoints": [
    "Plain-English Overview: High level explanation without jargon.",
    "Core Novelty: Primary architectural or algorithmic innovation.",
    "Methodology: Technical approach and experimental design.",
    "Empirical Results: Quantitative metrics and benchmark scores.",
    "Real-World Impact: Practical engineering implications."
  ]
}
```

### 3. Update Publish Timestamp
Update the `data-publish-utc` attribute and label in `index.html`:
```html
<div class="version-badge" data-publish-utc="YYYY-MM-DDTHH:MM:SSZ">
  Published: YYYY-MM-DDTHH:MM:SSZ
</div>
```

### 4. Verification & Guardrail Audit
Run the automated guardrail validation before staging:
```bash
node validate.js
```
*Never commit or push if `validate.js` fails.*

### 5. Commit and Synchronize
```bash
git add . && git commit -m "feat(data): add <topic-or-paper-name>" && git push origin main
```

---

## Content Integrity & Sourcing Rules
* Always provide direct public URLs (such as arXiv or official open access portals).
* All descriptions must be original technical synthesis. Do not reproduce verbatim abstract text.
* Macro industry trends must highlight broad market movements without naming individual private commercial firms.
