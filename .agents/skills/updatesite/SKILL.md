---
name: updatesite
description: >-
  Triggers the on-demand research site update workflow whenever "/updatesite" is mentioned in chat.
  Reads atomic date and time from remote NTP servers (time.cloudflare.com, time.google.com, time.aws.com, pool.ntp.org),
  validates existing content without unnecessary paraphrasing, incorporates newly recognized top-tier research papers,
  validates commit messages against company/university brand rules, executes guardrails, and deploys to GitHub Pages.
  Strictly scoped to the nishanth-rd/research repository; never enabled globally.
---

# Site Update Skill (/updatesite)

Use this procedure whenever the user mentions `/updatesite` in chat while operating in `nishanth-rd/research`. This workflow is time-agnostic and functions on-demand whenever triggered—whether tomorrow, in several weeks, months, or years into the future.

## Execution Protocol

1. **Query Remote Date & Time:**
   ```bash
   node scripts/get_remote_time.js
   ```
   Extract the verified atomic UTC date/time and update `data-publish-utc` in `index.html`.

2. **Integrity Audit (Step 1):**
   Verify all records across `ai.json`, `edge.json`, `transport.json`, `enterprise.json`, `security.json`, `science.json`, `repos.json`, and `usecases.json` (no artificial per-tab item limit).

3. **Gap & Sourcing Analysis (Steps 2 & 3):**
   If top researchers recently published a widely recognized breakthrough paper in one of the 4 domains, update or append to the relevant year record. Strictly avoid arbitrary paraphrasing of already valid content.

4. **Verify Commit Hygiene (Zero Corporate/Academic Brand Names):**
   ```bash
   node validate.js --check-commit "feat(data): update research catalogue and synchronize publish timestamp"
   ```

5. **Run Pre-Commit Guardrails:**
   ```bash
   node validate.js
   ```

6. **Commit and Deploy (Strictly Neutral Commit Message):**
   ```bash
   git add . && git commit -m "feat(data): update research catalogue and synchronize publish timestamp" && git push origin main
   ```
