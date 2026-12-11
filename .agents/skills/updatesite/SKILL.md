---
name: updatesite
description: >-
  Triggers the on-demand research site update workflow whenever "/updatesite" is mentioned in chat.
  Reads atomic date and time from remote NTP servers (time.cloudflare.com, time.google.com, time.aws.com, pool.ntp.org),
  validates existing Markdown pages without unnecessary paraphrasing, incorporates newly recognized top-tier research papers,
  enforces <300-line Markdown page limits, validates commit messages against company/university brand rules,
  executes guardrails, and deploys to GitHub Pages.
  Strictly scoped to the nishanth-rd/research repository; never enabled globally.
---

# Site Update Skill (/updatesite)

Use this procedure whenever the user mentions `/updatesite` in chat while operating in `nishanth-rd/research`.

## Execution Protocol

1. **Query Remote Date & Time:**
   ```bash
   node scripts/get_remote_time.js
   ```
   Extract the verified atomic UTC date/time and update the `Published:` badge in `src/01_index.md`.

2. **Integrity Audit:**
   Review target domain folders under `src/` (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`) without arbitrary paraphrasing of already valid content.

3. **Add New Entries (`< 2000` lines/file):**
   Append new entries in the relevant Year (`src/<domain>/<NN>_<year>.md` under `## Q1`..`## Q4` / `## General`), `repos` (`src/repos/<NN>_<year>.md`), Sector (`src/usecases/<NN>_<sector>.md`), or Arena (`src/skills/<NN>_<arena>.md`) file using inline code pills (`` `...` ``) and `<details><summary>...</summary>` blocks. Keep one file per year/sector/arena without `-a`/`-b` splits. When creating a new file, link it in `src/<domain>/01_index.md` and add it in `src/SUMMARY.md`.

4. **Verify Commit Hygiene & Guardrails:**
   ```bash
   node validate.js --check-commit "feat(docs): update research catalogue and synchronize publish timestamp"
   ```

5. **Build Check (if mdBook is installed locally):**
   ```bash
   mdbook build --dest-dir /tmp/research
   ```

6. **Commit and Deploy (Strictly Neutral Commit Message):**
   ```bash
   git add . && git commit -m "feat(docs): update research catalogue and synchronize publish timestamp" && git push origin main
   ```
