# Research & Systems Pulse: On-Demand Update Guide

This runbook documents how to update the **Tech & AI Research Hub** mdBook portal ([https://nishanth-rd.github.io/research/](https://nishanth-rd.github.io/research/)).

The update procedure is **on-demand and time-agnostic**.

---

## 1. Quick Update via Trigger Command: `/updatesite`

When operating inside `nishanth-rd/research`, mentioning `/updatesite` in chat triggers `.agents/skills/updatesite/SKILL.md`:
1. Queries remote atomic time servers (`node scripts/get_remote_time.js`).
2. Audits existing domain Markdown pages without unnecessary paraphrasing.
3. Adds newly recognized top-tier research entries to `src/<domain>/` while keeping `.md` files `< 2000` lines (single file per year/sector/arena, no `-a`/`-b` splits).
4. Enforces vendor-neutral git commit hygiene (`node validate.js --check-commit "<msg>"`).
5. Runs `node validate.js` and deploys via GitHub Actions.

---

## 2. Step-by-Step Manual Update Procedure

### Step 1: Remote Time Synchronization
```bash
node scripts/get_remote_time.js
```
Update the `Published:` badge in `src/01_index.md`:
```markdown
`Published: YYYY-MM-DDTHH:MM:SSZ`
```

### Step 2: Add or Update Markdown Content
Edit the appropriate domain folder under `src/` (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`):
- Keep every `.md` file **under 2000 lines** (no `-a`/`-b` file splits).
- Place paper/paradigm entries in `src/<domain>/<NN>_<year>.md` (under `## Q1`..`## Q4` / `## General`), `repos` in `src/repos/<NN>_<year>.md`, `usecases` in `src/usecases/<NN>_<sector>.md`, and `skills` in `src/skills/<NN>_<arena>.md`.
- When adding a new page or year file, add a link in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.
- Use inline code pills (`` `...` ``) for metadata and `<details><summary>Summary & Deep Dive</summary>` blocks for long-form notes.
- Ensure all external URLs use `https://` and all diagrams are inside fenced ```` ```text ```` blocks.

### Step 3: Verify Guardrails & Build
```bash
node validate.js --check-commit "feat(docs): update research catalogue and synchronize publish timestamp"
mdbook build --dest-dir /tmp/research
```

### Step 4: Commit & Push
Keep commit messages strictly vendor-neutral (no company or university names):
```bash
git add . && git commit -m "feat(docs): update research catalogue and synchronize publish timestamp" && git push origin main
```
