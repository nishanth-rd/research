# Repository Runbook & Operational Guidelines

## Overview
This repository hosts the **Tech & AI Research Hub** mdBook knowledge portal, published at `https://nishanth-rd.github.io/research/`.

---

## Architecture & Directory Layout

Content is authored directly in clean mdBook Markdown organized by domain folder:

* `book.toml` - Minimal mdBook configuration (Ayu default theme, `/tmp/research` build-dir).
* `src/SUMMARY.md` - mdBook sidebar and chapter hierarchy.
* `src/01_index.md` - Home page with overview, `Published:` UTC badge, freshness legend, and 9 domain links.
* `src/<domain>/` - Domain folders (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`), each containing `01_index.md` plus numbered `<NN>_<topic>.md` subpages (`< 2000` lines each).
* `validate.js` - Automated Markdown guardrail validator (`< 2000` lines/page, placeholders, personal paths, HTTPS URLs, fake arXiv check, AI disclaimers, `Verified:`/`Published:` timestamps, `SUMMARY.md` coverage, `--check-commit`, and `--check-links`).
* `scripts/get_remote_time.js` - Multi-server atomic NTP & HTTPS remote time synchronizer.
* `scripts/check_links.js` - Live DOI Handle API & external HTTPS liveness auditor.
* `UPDATE.md` - Tool-agnostic operational runbook for weekly audits, inclusion criteria, updates, and publishing.
* `.agents/skills/updatesite/SKILL.md` - Repository-scoped Antigravity trigger skill for `/updatesite`.
* `.github/workflows/deploy.yml` - Automated GitHub Pages build & deployment pipeline (`validate.js` + `mdbook build` + `deploy-pages` on push to `main`).
* `.github/workflows/weekly-audit.yml` - Weekly scheduled audit (`06:00 UTC` Mondays) running `node validate.js --check-links`, freshness checks, and updating a `[Weekly Review]` GitHub issue.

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

### 2. Markdown Entry Rules (`< 2000` Lines per File)
- Keep every `.md` file under `src/` **under 2000 lines** (avoid splitting into `-a`/`-b`/`-c` files).
- Follow the inclusion criteria in `UPDATE.md`; place entries strictly under their actual publication/release year (`src/<domain>/<NN>_<year>.md`, with `## Q1`..`## Q4` / `## General` headings) for paper/paradigm domains and `repos`, by **Sector** (`src/usecases/<NN>_<sector>.md`) for `usecases`, and by **Career Arena** (`src/skills/<NN>_<arena>.md`) for `skills`.
- When adding a new page or year file, link it in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.
- Use inline code pills (`` `...` ``) for years/categories/signals (including optional `` `Verified: YYYY-MM-DD` `` on newly audited entries) and `<details><summary>...</summary>` blocks for deep summaries.
- Use `https://` links only and put ASCII/text diagrams in fenced ```` ```text ```` blocks.

### 3. Update Timestamps (`Published:` vs `Verified:`)
Run `node scripts/get_remote_time.js` and update `Published:` in `src/01_index.md`:
```markdown
`Published: YYYY-MM-DDTHH:MM:SSZ`
```
Only update `Verified:` dates (`src/<domain>/01_index.md` and per-entry `` `Verified: YYYY-MM-DD` ``) on domains and entries whose claims, year/licensing accuracy, and links were **actually audited** during the run.

### 4. Verification, Link Check & Guardrail Audit
```bash
node validate.js --check-commit "feat(docs): update research catalogue and synchronize publish timestamp"
node validate.js --check-links
mdbook build --dest-dir /tmp/research
```
*Never commit or push if `validate.js` or `mdbook build` fails. (If running offline, run `node validate.js`.)*

### 5. Commit and Synchronize
**Vendor-Neutral Commit Policy:** Strictly forbid highlighting or naming any company or university names in git commit messages.
```bash
git add . && git commit -m "feat(docs): update research catalogue and synchronize publish timestamp" && git push origin main
```
*(Skip commit/push if instructed to keep changes local.)*
