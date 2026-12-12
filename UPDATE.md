# Research & Systems Pulse: Update & Audit Guide

This runbook documents how to maintain, audit, and publish the **Tech & AI Research Hub** mdBook portal ([https://nishanth-rd.github.io/research/](https://nishanth-rd.github.io/research/)) using standard CLI tools (`node`, `mdbook`, `git`)—independent of any specific AI assistant.

---

## 1. Update Cadence & Triggers

* **Automated Weekly Audit (`.github/workflows/weekly-audit.yml`):** Runs every Monday at `06:00 UTC` (and manually via `workflow_dispatch`). It executes `node validate.js --check-links`, flags domain pages whose `Verified:` date is older than 30 days, checks DOI/HTTPS link health, and opens or updates a `[Weekly Review]` GitHub issue.
* **On-Demand Updates (Tool-Agnostic CLI or `/updatesite`):** Follow Section 2 manually with any editor/assistant, or mention `/updatesite` in chat inside `nishanth-rd/research` if using an assistant with `.agents/skills/updatesite/SKILL.md` enabled.

---

## 2. Step-by-Step Update & Publish Procedure

### Step 1: Remote Time Synchronization & Freshness Rules
Do not rely on local workstation clocks. Fetch verified UTC time from authoritative remote servers:
```bash
node scripts/get_remote_time.js
```

Distinguish the two timestamps strictly:
* **`Published:` (`src/01_index.md`):** Records the latest portal build/release UTC timestamp (`Published: YYYY-MM-DDTHH:MM:SSZ`). Update on content releases.
* **`Verified:` (`src/<domain>/01_index.md` and optional per-entry `` `Verified: YYYY-MM-DD` `` pills):** Only update `Verified:` on pages and entries whose underlying claims, publication year, licensing, and URLs were **actually checked** during this run. Never bump `Verified:` blindly on untouched domains.

### Step 2: Inclusion Criteria & Content Audit (No Arbitrary Paraphrasing)
Edit the appropriate domain folder under `src/` (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`):
* **Strict Rule:** Avoid arbitrary paraphrasing or rewriting of already valid entries.
* **When to Add or Update Entries:** Only update when an entry meets objective curation standards:
  1. **Breakthrough Paper / Paradigm:** Peer-reviewed venue or widely adopted landmark technical report/arXiv milestone with reproducible empirical or architectural contributions. Never list prior-year papers under the current year's chapter.
  2. **Active Open-Source / Production Relevance (`repos`, `usecases`, `skills`):** Actively maintained repository, verified production deployment, or authoritative workforce/industry benchmark (include `` `Verified: YYYY-MM-DD` `` on newly audited entries).
  3. **Factual Correction or New Calendar Year:** Fixing misattributed claims, licensing labels (`opensource model` vs. `proprietary model`), unsubstantiated metrics, outdated preprint links, or opening a new calendar-year file.
* Exclude promotional vendor posts and unsubstantiated claims not grounded in the linked source.
* Keep every `.md` file **under 2000 lines** (no `-a`/`-b` file splits).
* Place paper/paradigm entries in `src/<domain>/<NN>_<year>.md` (under `## Q1`..`## Q4` / `## General`), `repos` in `src/repos/<NN>_<year>.md`, `usecases` in `src/usecases/<NN>_<sector>.md`, and `skills` in `src/skills/<NN>_<arena>.md`.
* When adding a new page or year file, add a link in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.
* Use inline code pills (`` `...` ``) for metadata and `<details><summary>Summary & Deep Dive</summary>` blocks for long-form notes.
* Ensure all external URLs use `https://` and all diagrams are inside fenced ```` ```text ```` blocks.

### Step 3: Verify Guardrails, Links & Build
Keep commit messages strictly vendor-neutral (no company or university names):
```bash
node validate.js --check-commit "feat(docs): update research catalogue and synchronize publish timestamp"
node validate.js --check-links
mdbook build --dest-dir /tmp/research
```
*(In offline/sandboxed environments, run `node validate.js` and rely on `.github/workflows/weekly-audit.yml` or a networked run for `--check-links`.)*

### Step 4: Commit & Push to Publish
```bash
git add . && git commit -m "feat(docs): update research catalogue and synchronize publish timestamp" && git push origin main
```
Pushing to `main` triggers `.github/workflows/deploy.yml` to validate, build, and deploy to GitHub Pages. *(Skip commit/push if intentionally keeping local-only edits.)*
