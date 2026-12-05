# AI & Foundations (2026) — Q1 (a)

<Badge type="tip" text="4 entries" />

## DeepSeek-R1: Incentivizing Reasoning in LLMs via Large-Scale Reinforcement Learning

<Badge type="tip" text="2026" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** DeepSeek-AI Research Team  
**Tags:** `Reasoning` `Pure RL` `Test-Time Compute` `Chain-of-Thought`  
**Link:** [https://arxiv.org/abs/2501.12948](https://arxiv.org/abs/2501.12948)

Demonstrates that complex chain-of-thought reasoning emerges naturally through pure reinforcement learning without supervised warm-up.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Shows that AI models can learn to think, backtrack, and self-correct complex math and code problems purely by being rewarded for correct answers.
- Core Novelty & Architecture: Introduces DeepSeek-R1-Zero, trained via large-scale RL with rule-based verifiers, combined with multi-stage cold-start fine-tuning.
- Empirical Results & Impact: Scored 79.8% on AIME 2024 and 97.3% on MATH-500, sparking an open-source industry shift toward inference-time compute scaling.

**Core Objective**

- Incentivize multi-step chain-of-thought reasoning, backtracking, and self-correction in LLMs via large-scale reinforcement learning.
- Show that complex reasoning emerges naturally from rule-based verifiable rewards without requiring massive human-labeled thought traces.

**Key Outcomes**

- Demonstrated pure RL emergence in DeepSeek-R1-Zero using rule-based verifiers, then refined readability via multi-stage cold-start fine-tuning.
- Scored 79.8% on AIME 2024 and 97.3% on MATH-500, catalyzing an open-source shift toward inference-time compute scaling.

**Future Scope**

- Extending rule-based RL verifiers beyond deterministic math and code into open-ended scientific, legal, and software engineering workflows.
- Reducing redundant overthinking tokens on simple queries while preserving deep self-correction on hard problems.

**Important Concepts**

- Pure RL Reasoning (R1-Zero): Trains directly against correctness verifiers so reflection and backtracking emerge autonomously.
- Cold-Start Multi-Stage RL: Seeds clean formatting with curated cold-start data before scaling verifiable reinforcement learning.
- Test-Time Chain-of-Thought Scaling: Allocates longer output reasoning traces during inference to solve harder benchmarks.

**Why Read & Learn**

- Essential reading for understanding how RL with verifiable rewards unlocks self-reflection and test-time reasoning.
- Provides the foundational open recipe behind modern open-weight reasoning models and distillation pipelines.

**Architecture Flow**

```text
[Base / Cold-Start LLM Policy]
          │
          ▼
[Long CoT Rollout Generation]
          │
          ▼
[Rule-Based Math/Code Verifiers]
          │
          ▼
[Large-Scale RL Policy Update]
```

:::

## Kimi k1.5: Scaling Long-Context Multimodal Reasoning with Policy Optimization

<Badge type="tip" text="2026" /> <Badge type="info" text="top researchers" />

**Authors:** Moonshot AI Research  
**Tags:** `Multimodal` `Long-Context` `Visual Reasoning` `Policy RL`  
**Link:** [https://arxiv.org/abs/2501.12599](https://arxiv.org/abs/2501.12599)

Scales multi-modal reinforcement learning to achieve frontier mathematical and visual reasoning over million-token contexts.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Gives AI the ability to examine hundreds of dense PDF pages, high-resolution diagrams, and technical videos at once and reason through them step-by-step.
- Core Novelty & Architecture: Combines long-context visual encoding with policy optimization specifically tuned for visual chain-of-thought and spatial planning.
- Empirical Results & Impact: Outperforms contemporary closed models on multi-discipline reasoning benchmarks while handling 2M+ token contexts natively.

**Core Objective**

- Scale reinforcement learning and policy optimization across long-context multimodal inputs combining text, dense documents, diagrams, and video.
- Unify visual perception with step-by-step chain-of-thought and spatial planning over massive context windows.

**Key Outcomes**

- Outperformed contemporary closed models on multi-discipline reasoning benchmarks while natively processing 2M+ token contexts.
- Enabled step-by-step multimodal reasoning across hundreds of dense PDF pages, technical diagrams, and video frames.

**Future Scope**

- Improving compute efficiency and token compression for multi-million-token multimodal RL rollouts.
- Extending visual policy optimization to interactive GUI navigation, CAD inspection, and embodied spatial control.

**Important Concepts**

- Long-Context Multimodal RL: Applies policy optimization over trajectories spanning millions of interleaved text and visual tokens.
- Visual Chain-of-Thought: Aligns visual region inspection with intermediate textual reasoning and spatial planning steps.
- 2M+ Native Context Window: Retains cross-document and cross-frame dependencies without lossy external chunking.

**Why Read & Learn**

- Illustrates how RL-based reasoning extends beyond pure text into complex diagrams, videos, and multi-document engineering workflows.
- Shows practical design patterns for unifying ultra-long context windows with policy optimization.

**Architecture Flow**

```text
[Dense PDFs / Diagrams / Video (2M+)]
          │
          ▼
[Long-Context Multimodal Encoder]
          │
          ▼
[Visual CoT & Spatial Planning]
          │
          ▼
[Policy RL Optimization Loop]
```

:::

## MiniMax-01: Scaling Foundation Models with Lightning Linear Attention

<Badge type="tip" text="2026" /> <Badge type="info" text="top researchers" />

**Authors:** MiniMax AI Team  
**Tags:** `Linear Attention` `Hybrid MoE` `4M Context` `Constant Memory`  
**Link:** [https://arxiv.org/abs/2501.08313](https://arxiv.org/abs/2501.08313)

Deploys hybrid Lightning Linear Attention allowing 4-million-token context processing with constant memory inference.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Conventional AI models run out of memory on huge codebases; MiniMax-01 uses lightning linear attention to process 4 million tokens with steady, constant RAM usage.
- Core Novelty & Architecture: Formulates tile-based block Lightning Attention, achieving true O(1) inference memory overhead without sacrificing language modeling perplexity.
- Empirical Results & Impact: Delivers 10x higher serving throughput on ultra-long context prompts compared to standard FlashAttention-2 Transformer baselines.

**Core Objective**

- Eliminate the quadratic memory and compute bottleneck of standard attention when serving multi-million-token contexts.
- Scale a foundation model to 4-million-token context lengths while maintaining constant O(1) inference memory overhead.

**Key Outcomes**

- Formulated tile-based block Lightning Linear Attention achieving constant O(1) inference memory without sacrificing language perplexity.
- Delivered 10x higher serving throughput on ultra-long context prompts compared to standard FlashAttention-2 Transformer baselines.

**Future Scope**

- Tightening hybrid ratios between linear attention blocks and exact recall mechanisms for ultra-long needle retrieval.
- Hardware-native kernel fusion for tiled linear attention across edge and datacenter accelerators.

**Important Concepts**

- Lightning Linear Attention: Uses tile-based block computation to replace quadratic O(N^2) attention with linear scaling.
- Constant O(1) Inference Memory: Maintains fixed state footprint during decoding regardless of 4M-token prompt length.
- Hybrid MoE Integration: Combines sparse expert capacity with linear-time sequence mixing.

**Why Read & Learn**

- Shows how linear attention scales to 4-million-token production contexts where quadratic KV caches exhaust GPU memory.
- Highlights the systems math behind achieving 10x long-context throughput improvements.

**Architecture Flow**

```text
[4M-Token Input Sequence]
          │
          ▼
[Tile-Based Block Partitioning]
          │
          ▼
[Lightning Linear Attention + MoE]
          │
          ▼
[O(1) Memory Token Decoding]
```

:::

## Mamba-3: Improved Sequence Modeling Using State Space Principles

<Badge type="tip" text="2026" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" />

**Authors:** Aakash Lahoti, Kevin Y. Li, Berlin Chen, Tri Dao, Albert Gu, et al.  
**Tags:** `Mamba-3` `State Space Models` `MIMO` `Sub-Quadratic Inference`  
**Link:** [https://arxiv.org/abs/2603.15569](https://arxiv.org/abs/2603.15569)

Introduces complex-valued state updates and MIMO recurrence to advance inference-first sub-quadratic sequence modeling.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Standard attention slows down as conversations grow long; Mamba-3 upgrades linear-time state space models so they track complex context and run fast during token decoding without losing accuracy.
- Core Novelty & Architecture: Formulates a more expressive recurrence from SSM discretization, introduces complex-valued state updates for richer state tracking, and adds a Multi-Input, Multi-Output (MIMO) structure.
- Empirical Results & Impact: At 1.5B scale, Mamba-3 MIMO beats Gated DeltaNet by 1.8 points on downstream benchmarks and matches Mamba-2 perplexity using half the state size.

**Core Objective**

- Advance linear-time State Space Models (SSMs) for inference-first efficiency and richer long-context state tracking.
- Overcome state-capacity limitations of earlier SSMs without sacrificing sub-quadratic decoding speed.

**Key Outcomes**

- Introduced complex-valued state updates and a Multi-Input, Multi-Output (MIMO) recurrence derived from improved SSM discretization.
- At 1.5B scale, Mamba-3 MIMO beat Gated DeltaNet by 1.8 points on benchmarks and matched Mamba-2 perplexity with half the state size.

**Future Scope**

- Scaling MIMO Mamba-3 backbones into tens-of-billions parameter MoE and multimodal hybrids.
- Designing specialized hardware kernels for complex-valued recurrent state updates during parallel prefill and streaming decode.

**Important Concepts**

- Complex-Valued State Updates: Enriches recurrent state dynamics for stronger tracking over long sequences.
- MIMO SSM Recurrence: Processes multi-input, multi-output state transitions for higher expressive capacity per state byte.
- Inference-First Sub-Quadratic Design: Targets smaller state footprints and fast linear-time decoding.

**Why Read & Learn**

- Crucial follow-up to Mamba-2 showing how algorithmic SSM refinements halve state size while raising accuracy.
- Must-read for engineers building sub-quadratic sequence models for long-context or streaming workloads.

**Architecture Flow**

```text
[Input Sequence Embeddings]
          │
          ▼
[Improved SSM Discretization]
          │
          ▼
[Complex State + MIMO Recurrence]
          │
          ▼
[Half-State Sub-Quadratic Decode]
```

:::

