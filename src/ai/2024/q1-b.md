# AI & Foundations (2024) — Q1 (b)

<Badge type="tip" text="2 entries" />

## Gemma: Open Models Based on Gemini Research and Technology

<Badge type="tip" text="2024" /> <Badge type="info" text="opensource model" />

**Authors:** Google Gemma Team  
**Tags:** `Gemma` `Open Weights` `Gemini Architecture` `RoPE`  
**Link:** [https://arxiv.org/abs/2403.08295](https://arxiv.org/abs/2403.08295)

Google's open-weights model family built from the same research and architecture powering Gemini.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Google released lightweight 2B and 7B parameter open models built with the same architecture and safety training used in its Gemini models.
- Core Novelty & Architecture: Employs multi-query attention, GeGLU activations, and normalizer scaling with RoPE positional embeddings trained on 6 trillion tokens.
- Empirical Results & Impact: Surpassed contemporary open models in its size class on academic benchmarks, accelerating local research on commodity workstations.

**Core Objective**

- Transfer architectural, training, and safety methodologies from large proprietary Gemini research into lightweight 2B and 7B open models.
- Enable strong reasoning and safety alignment on commodity developer workstations.

**Key Outcomes**

- Trained 2B and 7B models on 6 trillion tokens using Multi-Query Attention, GeGLU, RoPE, and normalizer scaling.
- Surpassed contemporary open models in its size class on academic benchmarks, accelerating local research.

**Future Scope**

- Upgrading compact 2B/7B bases with logit distillation and sliding-window attention (realized in Gemma 2).
- Deploying ultra-compact variants on mobile NPUs and browser WebGPU runtimes.

**Important Concepts**

- Multi-Query Attention (MQA): Shares a single key-value head across queries for compact memory footprints.
- GeGLU + RoPE + Normalizer Scaling: Stabilizes lightweight transformer representations across 6T training tokens.
- Safety-Aligned Small Footprints: Applies rigorous safety filtering and tuning down to 2B parameters.

**Why Read & Learn**

- Illustrates the architectural foundation of the Gemma open-model lineage and lightweight transformer design.
- Demonstrates how 6T-token scaling transforms 2B and 7B local-compute models.

**Architecture Flow**

```text
[6T Curated Training Tokens]
          │
          ▼
[RoPE + GeGLU + MQA Transformer]
          │
          ▼
[Safety & Instruction Alignment]
          │
          ▼
[2B / 7B Workstation Open Inference]
```

:::

## Self-Rewarding Language Models: Training LLMs to Judge Themselves

<Badge type="tip" text="2024" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Weizhe Yuan, Richard Yuanzhe Pang, Kyunghyun Cho, et al. (Meta AI / NYU)  
**Tags:** `Self-Rewarding` `LLM-as-a-Judge` `Iterative DPO` `Superalignment`  
**Link:** [https://arxiv.org/abs/2401.10020](https://arxiv.org/abs/2401.10020)

Trains the model to act as its own reward judge, creating a virtuous self-improvement cycle without human feedback.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Investigates how an AI model can grade its own answers and use those self-assigned grades to train itself to get smarter over time without human teachers.
- Core Novelty & Architecture: Uses an LLM-as-a-Judge prompt within an iterative DPO loop, where the model generates training candidate responses and evaluates their quality simultaneously.
- Empirical Results & Impact: Achieved successive improvements across instruction following and evaluation accuracy, laying the groundwork for autonomous superalignment.

**Core Objective**

- Investigate whether an LLM can generate its own candidate responses, judge their quality, and iteratively improve without continuous human labels.
- Break the human-annotation ceiling in preference alignment.

**Key Outcomes**

- Combined LLM-as-a-Judge prompting with an iterative DPO loop so both generation and judging capabilities improved across rounds.
- Achieved successive gains in instruction following and evaluation accuracy, pioneering autonomous self-improvement loops.

**Future Scope**

- Preventing reward hacking and judge drift during many unconstrained self-rewarding iterations.
- Grounding self-rewarding judges with external execution or symbolic verifiers for objective tasks.

**Important Concepts**

- LLM-as-a-Judge Self-Scoring: Uses the model itself to grade candidate completions on a structured rubric.
- Iterative DPO Loop: Feeds self-judged preference pairs back into DPO to upgrade both actor and judge simultaneously.
- Superalignment Foundations: Explores scaling alignment signals when human evaluators cannot verify superhuman outputs.

**Why Read & Learn**

- Pioneering work on closed-loop self-improvement where the model plays both student and reward judge.
- Essential context for modern synthetic preference generation and automated alignment research.

**Architecture Flow**

```text
[Model M_t Generates Candidates]
          │
          ▼
[M_t Acts as LLM-as-a-Judge]
          │
          ▼
[Self-Labeled Preference Pairs]
          │
          ▼
[Iterative DPO -> Upgraded M_{t+1}]
```

:::

