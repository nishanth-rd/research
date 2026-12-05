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
   Extract the verified atomic UTC date/time and update the `Published:` badge in `src/index.md`.

2. **Integrity Audit:**
   Review target domain folders under `src/` (`ai`, `edge`, `transport`, `enterprise`, `security`, `science`, `repos`, `usecases`, `skills`) without arbitrary paraphrasing of already valid content.

3. **Add New Entries (`< 300` lines/file):**
   Append new entries in the relevant Year → Quarter (`src/<domain>/<year>/q1.md`..`q4.md` / `general.md`), Year (`src/repos/<year>.md`), Sector (`src/usecases/<sector>.md`), or Arena (`src/skills/<arena>.md`) file using `<Badge>` pills and `::: details` blocks. If adding an entry would exceed 299 lines, split into `-a.md` / `-b.md`, link it in `src/<domain>/index.md`, and add it under the collapsed group in `src/.vitepress/config.mts`.

4. **Verify Commit Hygiene & Guardrails:**
   ```bash
   node validate.js --check-commit "feat(docs): update research catalogue and synchronize publish timestamp"
   ```

5. **Build Check (if VitePress is installed locally):**
   ```bash
   npm run docs:build
   ```

6. **Commit and Deploy (Strictly Neutral Commit Message):**
   ```bash
   git add . && git commit -m "feat(docs): update research catalogue and synchronize publish timestamp" && git push origin main
   ```
