# AI & Foundations (2025) — Q3 (b)

<Badge type="tip" text="2 entries" />

## Gemma 2: Improving Open Language Models at Practical Sizes

<Badge type="tip" text="2025" /> <Badge type="info" text="opensource model" />

**Authors:** Google Gemma Team  
**Tags:** `Gemma 2` `Knowledge Distillation` `Interleaved Attention` `Efficiency`  
**Link:** [https://arxiv.org/abs/2408.00118](https://arxiv.org/abs/2408.00118)

Packs frontier-class performance into practical 9B and 27B parameter footprints via large-scale logit distillation.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Proves that you don't need a giant 70B+ parameter model for enterprise tasks. By distilling knowledge into 9B and 27B sizes, Gemma 2 runs on a single consumer GPU.
- Core Novelty & Architecture: Integrates interleaved local sliding-window attention and global attention with soft-capping logit constraints to prevent numerical gradient overflow.
- Empirical Results & Impact: The 27B Gemma 2 outperformed contemporary 70B models on MMLU and LMSYS Chatbot Arena leaderboards.

**Core Objective**

- Pack frontier-class reasoning and language capability into practical 9B and 27B parameter sizes runnable on a single consumer GPU.
- Use large-scale logit knowledge distillation rather than standard next-token prediction alone.

**Key Outcomes**

- Integrated interleaved local sliding-window + global attention with logit soft-capping for training stability.
- The 27B Gemma 2 outperformed contemporary 70B models on MMLU and LMSYS Chatbot Arena leaderboards.

**Future Scope**

- Extending teacher-logit distillation to multimodal encoders and test-time reasoning trajectories.
- Deploying 9B/27B distilled architectures onto edge NPU and laptop unified-memory runtimes.

**Important Concepts**

- Large-Scale Logit Distillation: Trains compact 9B/27B students to match rich teacher probability distributions, not just hard labels.
- Interleaved Local-Global Attention: Alternates sliding-window attention with global layers to lower memory cost.
- Logit Soft-Capping: Bounds attention/output logits smoothly to prevent numerical gradient overflow.

**Why Read & Learn**

- Proves knowledge distillation from rich teacher logits dramatically raises the intelligence-per-parameter frontier.
- Introduces practical stability and memory tricks (soft-capping, interleaved SWA) widely reused in compact models.

**Architecture Flow**

```text
[Large Teacher Logit Probabilities]
          │
          ▼
[9B / 27B Student (Soft-Capped)]
          │
          ▼
[Interleaved Local + Global Attention]
          │
          ▼
[Single-GPU 70B-Class Inference]
```

:::

## Qwen2.5-Coder: The Code-Centric Foundation Model for Autonomous Engineering

<Badge type="tip" text="2025" /> <Badge type="info" text="opensource model" />

**Authors:** Alibaba Qwen Team (Hui, Yang, et al.)  
**Tags:** `Qwen Coder` `32B Parameters` `Code Synthesis` `Open Weights`  
**Link:** [https://arxiv.org/abs/2409.12186](https://arxiv.org/abs/2409.12186)

An open 32B coding model rivaling closed frontier code generators across code repair and unit test generation.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: An open-source model trained on 5.5 trillion tokens of code, mathematical logic, and documentation, excelling at writing, debugging, and explaining software.
- Core Novelty & Architecture: Combines synthetic execution feedback with real-world repository dependency trees across 128K context lengths.
- Empirical Results & Impact: Became the top-ranked open-weights model for developer tools, powering modern coding agents and terminal assistants globally.

**Core Objective**

- Create an open-weights 32B coding foundation model capable of autonomous code generation, repair, and unit testing.
- Capture real-world multi-file repository dependencies across 128K context windows.

**Key Outcomes**

- Trained on 5.5 trillion tokens of code, math, and documentation combining synthetic execution feedback with real dependency trees.
- Became the top-ranked open-weights coding model powering terminal assistants and coding agents globally.

**Future Scope**

- Training directly inside containerized multi-file test suites with RL execution feedback.
- Quantized 7B–32B variants powering sub-50ms local IDE autocomplete and autonomous refactoring.

**Important Concepts**

- 5.5T Code/Math Pretraining: Balances programming syntax, algorithmic logic, and technical documentation.
- Synthetic Execution Feedback: Verifies synthesized code against compilers and tests before retaining training samples.
- Repo Dependency Trees (128K): Packs cross-file imports and callers so the model reasons across whole repositories.

**Why Read & Learn**

- Shows why execution-verified data and repository dependency packing are essential for production coding models.
- Directly informs how modern open-source IDE copilots and CLI coding agents are trained.

**Architecture Flow**

```text
[5.5T Code + Repo Dependency Trees]
          │
          ▼
[Execution-Verified Synthetic Data]
          │
          ▼
[32B 128K Code Foundation Model]
          │
          ▼
[Code Repair, Tests & Agent Coding]
```

:::

