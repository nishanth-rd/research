# Repository Runbook & Operational Guidelines

## Overview
This repository hosts the **Tech & AI Research Hub** VitePress knowledge portal, published at `https://nishanth-rd.github.io/research/`.

---

## Architecture & Directory Layout

Content is authored directly in clean VitePress Markdown organized by domain folder:

* `package.json` - VitePress scripts (`docs:dev`, `docs:build`, `docs:preview`, `validate`).
* `src/.vitepress/config.mts` - Minimal VitePress configuration (dark theme, clean URLs, local search, sidebar).
* `src/index.md` - Home page with hero, `Published:` UTC badge, and 9 domain tiles.
* `src/<domain>/` - Domain folders (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`), each containing `index.md` plus `< 300`-line Markdown subpages.
* `validate.js` - Automated Markdown guardrail validator (`< 300` lines/page, placeholders, personal paths, HTTPS URLs, fake arXiv check, AI disclaimers, `--check-commit`).
* `scripts/get_remote_time.js` - Multi-server atomic NTP & HTTPS remote time synchronizer.
* `UPDATE.md` - Operational runbook for on-demand site updates and `/updatesite` protocol.
* `.agents/skills/updatesite/SKILL.md` - Repository-scoped Antigravity trigger skill for `/updatesite`.
* `.github/workflows/deploy.yml` - Automated GitHub Pages deployment pipeline (`validate.js` + `npm run docs:build`).

---

## Single-Turn Update Protocol

### 1. Select Target Domain Folder
* AI / LLM / Foundations → `src/ai/`
* Edge / Quantization / Silicon → `src/edge/`
* Transportation / Sensors / Autonomy → `src/transport/`
* Engineering / SDD / Workflows → `src/enterprise/`
* Security / Safety / Interpretability → `src/security/`
* Science / Bio / Weather / Lean 4 → `src/science/`
* Open-Source Repos & ML Tools → `src/repos/`
* AI / ML / EdgeAI Use Cases → `src/usecases/`
* High-Demand Skills & Careers → `src/skills/`

### 2. Markdown Entry Rules (`< 300` Lines per File)
- Keep every `.md` file under `src/` strictly **under 300 lines**.
- Organize entries by **Year → Quarter** (`src/<domain>/<year>/q1.md`..`q4.md` or `general.md` for non-arXiv links) for paper/paradigm domains (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`), by **Year** (`src/repos/<year>.md`) for `repos`, by **Sector** (`src/usecases/<sector>.md`) for `usecases`, and by **Career Arena** (`src/skills/<arena>.md`) for `skills`.
- If adding a new entry would push a file to 300+ lines, split into `-a.md` / `-b.md`, link it in `src/<domain>/index.md`, and add it under the collapsed group in `src/.vitepress/config.mts`.
- Use `<Badge type="tip|info|warning" text="..." />` pills for years/categories/signals and `::: details ... :::` blocks for deep summaries.
- Use `https://` links only and put ASCII/text diagrams in fenced ```` ```text ```` blocks.

### 3. Update Publish Timestamp
Run `node scripts/get_remote_time.js` and update the `Published:` badge in `src/index.md`:
```markdown
<Badge type="info" text="Published: YYYY-MM-DDTHH:MM:SSZ" />
```

### 4. Verification & Guardrail Audit
```bash
node validate.js --check-commit "feat(docs): update research catalogue and synchronize publish timestamp"
```
*Never commit or push if `validate.js` fails.*

### 5. Commit and Synchronize
**Vendor-Neutral Commit Policy:** Strictly forbid highlighting or naming any company or university names in git commit messages.
```bash
git add . && git commit -m "feat(docs): update research catalogue and synchronize publish timestamp" && git push origin main
```
