# Research & Systems Pulse: On-Demand Update Guide

This runbook documents how to update the **Tech & AI Research Hub** VitePress portal ([https://nishanth-rd.github.io/research/](https://nishanth-rd.github.io/research/)).

The update procedure is **on-demand and time-agnostic**.

---

## 1. Quick Update via Trigger Command: `/updatesite`

When operating inside `nishanth-rd/research`, mentioning `/updatesite` in chat triggers `.agents/skills/updatesite/SKILL.md`:
1. Queries remote atomic time servers (`node scripts/get_remote_time.js`).
2. Audits existing domain Markdown pages without unnecessary paraphrasing.
3. Adds newly recognized top-tier research entries to `src/<domain>/` while keeping every `.md` file `< 300` lines.
4. Enforces vendor-neutral git commit hygiene (`node validate.js --check-commit "<msg>"`).
5. Runs `node validate.js` and deploys via GitHub Actions.

---

## 2. Step-by-Step Manual Update Procedure

### Step 1: Remote Time Synchronization
```bash
node scripts/get_remote_time.js
```
Update the `Published:` badge in `src/index.md`:
```markdown
<Badge type="info" text="Published: YYYY-MM-DDTHH:MM:SSZ" />
```

### Step 2: Add or Update Markdown Content
Edit the appropriate domain folder under `src/` (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`):
- Keep every `.md` file strictly **under 300 lines**.
- Place paper/paradigm entries in `src/<domain>/<year>/q1.md`..`q4.md` (or `general.md`), `repos` in `src/repos/<year>.md`, `usecases` in `src/usecases/<sector>.md`, and `skills` in `src/skills/<arena>.md`.
- If adding an entry pushes a file to 300+ lines, split into `-a.md` / `-b.md`, add a link in `src/<domain>/index.md`, and register it in `src/.vitepress/config.mts`.
- Use `<Badge>` pills for metadata and `::: details Summary & Deep Dive` blocks for long-form notes.
- Ensure all external URLs use `https://` and all diagrams are inside fenced ```` ```text ```` blocks.

### Step 3: Verify Guardrails & Build
```bash
node validate.js --check-commit "feat(docs): update research catalogue and synchronize publish timestamp"
npm run docs:build
```

### Step 4: Commit & Push
Keep commit messages strictly vendor-neutral (no company or university names):
```bash
git add . && git commit -m "feat(docs): update research catalogue and synchronize publish timestamp" && git push origin main
```
