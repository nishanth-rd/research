# Tech & AI Research Hub

A minimalist mdBook knowledge portal tracking advancements in Artificial Intelligence, Edge Systems, Autonomous Mobility, AI Security, AI for Science, Open-Source ML Tooling, Production Use Cases, and High-Demand Skills.

🌐 **Live Portal:** [https://nishanth-rd.github.io/research/](https://nishanth-rd.github.io/research/)

---

## Core Domains

1. **AI & Foundations (`src/ai/`):** MoE architectures, Multi-Head Latent Attention (MLA), test-time reasoning scaling, and state-space models.
2. **Edge & Micro-Inference (`src/edge/`):** Sub-1-bit quantization, on-die SRAM optimization, micro-NPUs, and KV cache pruning.
3. **Autonomous Mobility & Robotics (`src/transport/`):** End-to-end autonomous perception, generalist humanoid VLAs, 4D millimeter-wave radar fusion, and C-V2X vehicle systems.
4. **AI-Driven Engineering (`src/enterprise/`):** Spec-Driven Development (SDD), agentic harnesses, evaluation-driven benchmarking, and trending engineering roles.
5. **AI Security & Safety (`src/security/`):** Prompt-injection defenses, mechanistic interpretability, multi-agent oversight, and confidential GPU inference.
6. **AI for Science & Formal Math (`src/science/`):** Biomolecular structure & protein design, neural Earth-system weather forecasting, materials discovery, and Lean 4 formal theorem proving.
7. **Open-Source Repos & ML Tools (`src/repos/`):** Actively maintained GitHub frameworks, LLM serving engines, GPU kernels, RL post-training, vector/RAG infra, robotics simulators, and MLOps (2016–2026).
8. **AI, ML & EdgeAI Use Cases (`src/usecases/`):** Active & future-demand deployments spanning general ML, enterprise AI, EdgeAI, and cited industry articles.
9. **High-Demand Skills & Careers (`src/skills/`):** Credible-source-backed skill guides across corporate, tech infra, startups, interdisciplinary sectors, and research institutions.

---

## Local Development & Preview

Using the included `run.sh` helper (Docker Nginx preview on port `8082` by default):

```bash
./run.sh        # Build and start Docker preview at http://localhost:8082/research/
./run.sh stop   # Stop the preview container
./run.sh dev    # Run local mdBook dev server (builds to /tmp/research)
```

Or directly with mdBook:

```bash
mdbook serve --dest-dir /tmp/research
```

Build the production static site:

```bash
mdbook build --dest-dir /tmp/research
```

---

## Content Integrity & Pre-Commit Guardrails

Run the automated Markdown & hygiene validator before committing:

```bash
# Validate Markdown pages, Verified/Published timestamps, SUMMARY.md coverage, paths, and URLs
node validate.js

# Also verify live DOI resolution and external HTTPS link liveness
node validate.js --check-links
```

Every Markdown page under `src/` must stay under **2000 lines** (no `-a`/`-b` file splitting needed). GitHub Actions automates both publishing and weekly audits:

* **Build & Deploy (`.github/workflows/deploy.yml`):** Runs `node validate.js`, builds the mdBook site, and deploys it to GitHub Pages on every push to `main` (and via `workflow_dispatch`).
* **Weekly Audit (`.github/workflows/weekly-audit.yml`):** Runs every Monday at `06:00 UTC` (plus `workflow_dispatch`) to execute `node validate.js --check-links`, check `Verified:` freshness across domain pages, and open or update a `[Weekly Review]` GitHub issue.

---

## Maintenance & Deployment

* Tool-agnostic update runbook & inclusion criteria: [UPDATE.md](UPDATE.md)
* Assistant-oriented execution guidelines: [GEMINI.md](GEMINI.md)
* If using an assistant with repository skills enabled, mentioning `/updatesite` in chat inside this repository triggers the same sequence automatically.

## License
Software code is licensed under the **MIT License**; research notes and syntheses are licensed under **Creative Commons Attribution 4.0 International (CC-BY-4.0)**. See [LICENSE](LICENSE) for details.
