# Repository Runbook & Operational Guidelines

## Overview
This repository hosts the **Tech & AI Research Hub** mdBook knowledge portal, published at `https://nishanth-rd.github.io/research/`.

---

## Architecture & Directory Layout

Content is authored directly in clean mdBook Markdown organized by domain folder:

* `book.toml` - Minimal mdBook configuration (Ayu default theme, `/tmp/research` build-dir).
* `src/SUMMARY.md` - mdBook sidebar and chapter hierarchy.
* `src/01_index.md` - Home page with overview, `Published:` UTC badge, and 9 domain links.
* `src/<domain>/` - Domain folders (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`), each containing `01_index.md` plus numbered `<NN>_<topic>.md` subpages (`< 2000` lines each).
* `validate.js` - Automated Markdown guardrail validator (`< 2000` lines/page, placeholders, personal paths, HTTPS URLs, fake arXiv check, AI disclaimers, `--check-commit`).
* `scripts/get_remote_time.js` - Multi-server atomic NTP & HTTPS remote time synchronizer.
* `UPDATE.md` - Operational runbook for on-demand site updates and `/updatesite` protocol.
* `.agents/skills/updatesite/SKILL.md` - Repository-scoped Antigravity trigger skill for `/updatesite`.
* `.github/workflows/deploy.yml` - Automated GitHub Pages deployment pipeline (`validate.js` + `mdbook build`).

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
- Organize entries by **Year** (`src/<domain>/<NN>_<year>.md`, with `## Q1`..`## Q4` / `## General` headings) for paper/paradigm domains (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`) and `repos`, by **Sector** (`src/usecases/<NN>_<sector>.md`) for `usecases`, and by **Career Arena** (`src/skills/<NN>_<arena>.md`) for `skills`.
- When adding a new page or year file, link it in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.
- Use inline code pills (`` `...` ``) for years/categories/signals and `<details><summary>...</summary>` blocks for deep summaries.
- Use `https://` links only and put ASCII/text diagrams in fenced ```` ```text ```` blocks.

### 3. Update Publish Timestamp
Run `node scripts/get_remote_time.js` and update the `Published:` badge in `src/01_index.md`:
```markdown
`Published: YYYY-MM-DDTHH:MM:SSZ`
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
