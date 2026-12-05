# Tech & AI Research Hub

A minimalist VitePress knowledge portal tracking advancements in Artificial Intelligence, Edge Systems, Autonomous Mobility, AI Security, AI for Science, Open-Source ML Tooling, Production Use Cases, and High-Demand Skills.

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
./run.sh dev    # Run local VitePress dev server with Node
```

Or directly with npm:

```bash
npm install
npm run docs:dev
```

Build and preview the production static site:

```bash
npm run docs:build
npm run docs:preview
```

---

## Content Integrity & Pre-Commit Guardrails

Run the automated Markdown & hygiene validator before committing:

```bash
node validate.js
```

Every Markdown page under `src/` must stay under **300 lines** (split large topics into subpages and register them in `src/.vitepress/config.mts`). This check and `npm run docs:build` run automatically in GitHub Actions on every push to `main`.

---

## Maintenance & Deployment

* Master execution context: [GEMINI.md](GEMINI.md)
* On-demand site update runbook: [UPDATE.md](UPDATE.md)
* Mention `/updatesite` in chat while operating in this repository to trigger on-demand updates.
* Deployments to GitHub Pages are managed automatically via `.github/workflows/deploy.yml`.

## License
Code licensed under permissive terms; research notes licensed under Creative Commons Attribution 4.0 International. See [LICENSE](LICENSE) for details.
