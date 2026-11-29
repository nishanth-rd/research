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
* `scripts/get_remote_time.js` - Multi-server atomic NTP & HTTPS remote time synchronizer.
* `UPDATE.md` - Operational runbook for on-demand site updates and `/updatesite` protocol.
* `.agents/skills/updatesite/SKILL.md` - Repository-scoped Antigravity trigger skill for `/updatesite`.
* `data/ai.json` - Artificial Intelligence & Foundations research entries.
* `data/edge.json` - Edge Computing & Micro-Inference research entries.
* `data/transport.json` - Autonomous Mobility & Physical Robotics entries.
* `data/enterprise.json` - AI-driven engineering practices, SDD paradigms, and roles.
* `data/security.json` - AI security, prompt-injection defense, interpretability, and confidential compute.
* `data/science.json` - AI for science, structural biology, weather, materials, and Lean 4 formal math.
* `data/repos.json` - 10-year index of actively maintained open-source repositories & ML tools.
* `data/usecases.json` - Active & future-demand AI, ML & EdgeAI use cases by sector, focus pill, and industry citations.
* `data/skills.json` - Most demanding skills for corporate, startup, tech, interdisciplinary, and research careers (credible sources only).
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
**Vendor-Neutral Commit Policy:** Strictly forbid highlighting or naming any company or university names in git commit messages.
```bash
node validate.js --check-commit "feat(data): update research catalogue and synchronize publish timestamp"
git add . && git commit -m "feat(data): update research catalogue and synchronize publish timestamp" && git push origin main
```

---

## On-Demand Trigger Command: `/updatesite`
When `/updatesite` is mentioned in chat while operating in `nishanth-rd/research` (callable as-needed at any time: tomorrow, weeks, months, or years ahead):
1. **Remote Atomic Time:** Run `node scripts/get_remote_time.js` to query `time.cloudflare.com`, `time.google.com`, `time.aws.com`, or `pool.ntp.org` and update `data-publish-utc` in `index.html`.
2. **Audit Existing Records:** Verify data across all 4 domain collections (`data/*.json`).
3. **Gap & Sourcing Analysis:** Incorporate newly recognized top-tier publications without unnecessary paraphrasing of existing content.
4. **Guardrail Audit:** Execute `node validate.js --check-commit "<msg>"`.
5. **Neutral Commit & Push:** Commit with vendor-neutral description and push to `origin main` to trigger GitHub Actions deployment.

---

## Content Integrity & Sourcing Rules
* Always provide direct public URLs (such as arXiv or official open access portals).
* All descriptions must be original technical synthesis. Do not reproduce verbatim abstract text.
* Macro industry trends must highlight broad market movements without naming individual private commercial firms.
* Commit messages must never highlight corporate or academic institution names. Consult [UPDATE.md](UPDATE.md) for full operational procedures.
