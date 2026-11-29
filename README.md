# Tech & AI Research Hub

A minimalist knowledge portal tracking advancements in Artificial Intelligence, Edge Systems, Autonomous Mobility, and Modern AI-Native Engineering Paradigms. Styled in an authentic **Ocean and Slate** color palette with high-density technical curation.

🌐 **Live Portal:** [https://nishanth-rd.github.io/research/](https://nishanth-rd.github.io/research/)

---

## Core Domains

1. **Artificial Intelligence & Foundations:** MoE architectures, Multi-Head Latent Attention (MLA), test-time reasoning scaling, and state-space models.
2. **Edge Computing & Micro-Inference:** Sub-1-bit quantization, on-die SRAM optimization, micro-NPUs, and KV cache pruning.
3. **Autonomous Mobility & Physical Robotics:** End-to-end autonomous perception, generalist humanoid VLAs, 4D millimeter-wave radar fusion, and C-V2X vehicle systems.
4. **AI-Driven Engineering & Applied R&D Paradigms:** Spec-Driven Development (SDD), agentic harnesses, evaluation-driven benchmarking, and trending engineering specializations.
5. **AI Security, Safety & Trustworthy Systems:** Prompt-injection defenses, mechanistic interpretability, multi-agent oversight, and confidential GPU inference.
6. **AI for Science, Bio & Formal Math:** Biomolecular structure & protein design, neural Earth-system weather forecasting, materials discovery, and Lean 4 formal theorem proving.
7. **Popular Open-Source Repos & ML Tools (10-Year Index):** Actively maintained GitHub frameworks, LLM serving engines, GPU kernels, RL post-training, vector/RAG infra, robotics simulators, and MLOps (2016–2026).
8. **Top AI, ML & EdgeAI Use Cases:** Active & future-demand deployments spanning general ML, enterprise AI, EdgeAI, industry future focus, and cited company whitepapers/engineering articles.
9. **Most Demanding Skills for Jobs & High-Investment Sectors:** Credible-source-backed skill guide across corporate, tech infra, startups, interdisciplinary sectors, university labs, and research institutions (What, Why, How, Q&A, and Learning Roadmaps).

---

## Local Development & Preview

Because modern web browsers enforce security rules preventing relative JSON fetching via `file:///`, use one of the zero-dependency local preview methods below:

### Option 1: Native Node.js (Recommended)
No `npm install` needed—uses built-in Node.js modules:
```bash
node serve.js
```
Open **[http://localhost:8000](http://localhost:8000)** in your browser.

### Option 2: Python 3
```bash
python3 -m http.server 8000
```
Open **[http://localhost:8000](http://localhost:8000)** in your browser.

### Option 3: NPX Serve
```bash
npx serve .
```

---

## Content Integrity & Pre-Commit Guardrails

To prevent committing broken JSON, corrupted schemas, missing URLs, or placeholder text, run the automated validator:
```bash
node validate.js
```

This verification also runs automatically as a CI quality gate in GitHub Actions on every push to `main`. If validation fails, deployment to GitHub Pages is automatically blocked.

---

## Architecture & Maintenance

This repository utilizes a modular data architecture:
* Static viewer shell (`index.html`, `css/style.css`, `js/app.js`)
* Segmented data collections (`data/ai.json`, `data/edge.json`, `data/transport.json`, `data/enterprise.json`, `data/security.json`, `data/science.json`, `data/repos.json`, `data/usecases.json`, `data/skills.json`)
* Master execution context and update protocol: refer to [GEMINI.md](GEMINI.md)
* Complete on-demand site update runbook: refer to [UPDATE.md](UPDATE.md)
* Mention `/updatesite` in chat while operating in this repository to trigger on-demand updates.

---

## Deployment

Deployments to GitHub Pages are managed automatically via GitHub Actions upon pushing to the `main` branch.

## License
Code licensed under permissive terms; research notes licensed under Creative Commons Attribution 4.0 International. See [LICENSE](LICENSE) for details.
