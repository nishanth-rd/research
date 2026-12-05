# AI & Foundations (2025) — Q3 (a)

<Badge type="tip" text="4 entries" />

## HybridFlow (verl): A Flexible and Efficient RLHF & Post-Training Execution Framework

<Badge type="tip" text="2025" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Guangming Sheng, Chi Zhang, Zilingfeng Ye, Yanghua Peng, Haibin Lin, Chuan Wu, et al.  
**Tags:** `HybridFlow` `verl` `RLHF Infra` `Distributed RL`  
**Link:** [https://arxiv.org/abs/2409.19256](https://arxiv.org/abs/2409.19256)

Decouples RL control flow from actor/critic/rollout computation graphs, achieving up to 20x throughput gains across vLLM, FSDP, and Megatron.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Training reasoning models with RL requires juggling generation engines and training engines simultaneously; HybridFlow coordinates both cleanly across GPU clusters.
- Core Novelty & Architecture: Uses a hierarchical single-controller + multi-controller programming model with 3D-HybridEngine parameter resharding between training and rollout.
- Empirical Results & Impact: Delivered 1.5x to 20.6x throughput improvements over existing RLHF systems and powers the widely used open-source verl engine.

**Core Objective**

- Eliminate distributed synchronization bottlenecks when orchestrating rollout generation and gradient training in RLHF and reasoning RL.
- Provide a flexible programming abstraction spanning heterogeneous engines like vLLM, FSDP, and Megatron.

**Key Outcomes**

- Combined a hierarchical single-controller + multi-controller model with 3D-HybridEngine parameter resharding between training and rollout.
- Achieved 1.5x to 20.6x throughput improvements over existing RLHF systems and powers the widely adopted verl framework.

**Future Scope**

- Supporting fully asynchronous off-policy streaming rollouts for long-horizon multi-turn coding and web agents.
- Extending 3D-HybridEngine resharding to multi-node FP8/FP4 MoE policies and multimodal generators.

**Important Concepts**

- Hybrid Single/Multi-Controller: Keeps global RL dataflow readable in one script while running distributed SPMD workers fast.
- 3D-HybridEngine Resharding: Re-partitions model weights zero-redundantly between training (FSDP/Megatron) and rollout (vLLM).
- Decoupled RL Execution Graph: Separates control orchestration from actor, critic, and reference computation placement.

**Why Read & Learn**

- Essential systems paper for anyone training RLHF or RLVR models across multi-GPU clusters.
- Explains the architecture powering verl, the standard open-source engine behind modern RL post-training.

**Architecture Flow**

```text
[Single-Controller RL Dataflow]
          │
          ▼
[Multi-Controller SPMD Workers]
          │
          ▼
[3D-HybridEngine Weight Resharding]
          │
          ▼
[vLLM Rollouts <-> FSDP/Megatron Train]
```

:::

## Mooncake: A KVCache-Centric Disaggregated Architecture for LLM Serving

<Badge type="tip" text="2025" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Ruoyu Qin, Zheming Li, Weiran He, Mingxing Zhang, Xinran Xu, et al.  
**Tags:** `Disaggregated Serving` `KV Cache Pool` `Datacenter Infra` `Scheduling`  
**Link:** [https://arxiv.org/abs/2407.00079](https://arxiv.org/abs/2407.00079)

Separates prefill and decode pools around a distributed CPU/DRAM/SSD KV-cache store with overload-aware early rejection for high-load serving.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Prompt processing (prefill) and token generation (decoding) have opposite hardware bottlenecks; Mooncake separates them around a shared cluster-wide KV-cache memory pool.
- Core Novelty & Architecture: Builds a KVCache-centric disaggregated scheduler (Conductor) that maximizes prefix reuse across DRAM/SSD tiers while enforcing SLOs under burst traffic.
- Empirical Results & Impact: Enabled 59%–498% higher effective request throughput on long-context production traces compared to colocated serving.

**Core Objective**

- Eliminate interference between compute-heavy prefill and memory-bound decoding while maximizing KV-cache reuse across a cluster.
- Maintain strict serving latency SLOs under bursty, long-context production traffic.

**Key Outcomes**

- Built a KVCache-centric disaggregated scheduler (Conductor) pooling KV caches across distributed CPU, DRAM, and SSD tiers.
- Achieved 59%–498% higher effective request throughput on long-context production traces with overload-aware early rejection.

**Future Scope**

- Integrating RDMA-accelerated NVMe-to-HBM KV streaming for multi-million-token stateful agent sessions.
- Co-designing KV-cache compression (e.g., MLA or quantized KV) with tiered cluster-wide prefix eviction policies.

**Important Concepts**

- KVCache-Centric Disaggregation: Treats the distributed KV-cache pool as the central scheduling anchor between prefill and decode.
- Conductor Scheduler & Prefix Reuse: Routes requests to maximize cache hits across DRAM/SSD tiers.
- Overload-Aware Early Rejection: Predicts SLO violations before wasted prefill compute degrades healthy cluster traffic.

**Why Read & Learn**

- Defines how real-world long-context LLM serving clusters avoid collapsing under bursty workloads.
- Shows why distributed KV-cache memory hierarchy is as important as raw GPU FLOPs.

**Architecture Flow**

```text
[Incoming Prompt + Prefix Lookup]
          │
          ▼
[Conductor KVCache-Aware Scheduler]
          │
          ▼
[Prefill Pool <-> DRAM/SSD KV Pool]
          │
          ▼
[Dedicated Decode Pool -> Tokens]
```

:::

## Learning to Reason with LLMs: The Test-Time Compute Scaling Paradigm

<Badge type="tip" text="2025" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="top researchers" />

**Authors:** OpenAI Reasoning Research Team  
**Tags:** `Test-Time Compute` `Reasoning` `Chain-of-Thought` `Search-and-Learning`  
**Link:** [https://arxiv.org/abs/2409.06857](https://arxiv.org/abs/2409.06857)

Establishes a new scaling law showing that compute spent during inference ('thinking') reliably improves problem-solving accuracy.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Proved that allowing models to spend more seconds 'thinking' and searching before answering produces PhD-level math and coding performance.
- Core Novelty & Architecture: Formalizes the test-time compute scaling law: performance scales smoothly with test-time thinking tokens just as it does with training compute.
- Empirical Results & Impact: Qualified for the USA Math Olympiad (AIME) and ranked in the 89th percentile on Codeforces competitive programming contests.

**Core Objective**

- Establish whether allocating reinforcement-learned compute during inference ('thinking') yields a new reliable scaling law.
- Push language models from fast intuitive answers to PhD-level mathematical, scientific, and algorithmic reasoning.

**Key Outcomes**

- Formalized the test-time compute scaling law showing accuracy improves smoothly with increased test-time thinking tokens.
- Qualified for the USA Math Olympiad (AIME) and reached the 89th percentile on Codeforces competitive programming.

**Future Scope**

- Calibrating dynamic thinking budgets so models know when to stop reasoning early vs. explore alternative hypotheses.
- Combining internal chain-of-thought search with external code execution, theorem provers, and physical simulators.

**Important Concepts**

- Test-Time Compute Scaling Law: Complements pretraining scaling by trading inference thinking tokens for higher accuracy.
- Reinforcement-Trained Internal CoT: Teaches models to plan, verify, and revise strategies privately before answering.
- Search-and-Learning Integration: Unifies RL exploration with deliberate multi-step problem decomposition.

**Why Read & Learn**

- Marked the historic inflection point shifting AI scaling from pure pretraining size to test-time reasoning compute.
- Foundational context for every modern reasoning model, verifier, and agentic planner.

**Architecture Flow**

```text
[Complex STEM / Code Prompt]
          │
          ▼
[RL-Trained Deliberate Thinking CoT]
          │
          ▼
[Self-Critique & Strategy Revision]
          │
          ▼
[High-Confidence Final Response]
```

:::

## The Llama 3 Herd of Models: Open Foundation Architecture and 405B Scaling

<Badge type="tip" text="2025" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Meta AI Research Team (Dubey, Jauhri, et al.)  
**Tags:** `Llama 3.1` `405B Parameters` `Dense Scaling` `Synthetic Data`  
**Link:** [https://arxiv.org/abs/2407.21783](https://arxiv.org/abs/2407.21783)

The first publicly available 405B parameter dense foundation model rivaling top-tier proprietary frontier systems.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Meta trained and publicly released a massive 405-billion parameter AI model on 15 trillion tokens, matching the world's most powerful closed systems.
- Core Novelty & Architecture: Employs standard dense transformer scaling optimized for stability across 16,000 H100 GPUs with massive model-as-a-judge synthetic data filtering.
- Empirical Results & Impact: Achieved parity with leading closed frontier models across STEM benchmarks, multilingual translation, and tool use without proprietary lock-in.

**Core Objective**

- Train and openly release a 405B-parameter dense foundation model capable of rivaling top proprietary frontier systems.
- Demonstrate stable large-scale training across 16,000 H100 GPUs and 15 trillion curated tokens.

**Key Outcomes**

- Achieved parity with leading closed frontier models across STEM, multilingual translation, and tool-use benchmarks without lock-in.
- Established model-as-a-judge synthetic data filtering and 15T-token dense scaling recipes for the open ecosystem.

**Future Scope**

- Using 405B dense frontier models primarily as synthetic data teachers and logit-distillation sources for smaller models.
- Transitioning ultra-large open weights from dense 405B inference toward sparse MoE architectures.

**Important Concepts**

- 15T-Token Dense Transformer Scaling: Pushes standard dense architecture performance via massive high-quality token volume.
- Model-as-a-Judge Synthetic Filtering: Automates quality curation and post-training data refinement at cluster scale.
- 16K-GPU Distributed Fault-Tolerant Training: Engineered cluster reliability for multi-month synchronous pretraining.

**Why Read & Learn**

- Comprehensive engineering blueprint covering data mixing, 16K-GPU reliability, and post-training at 405B scale.
- Explains why dense 405B models became the teacher backbone for smaller open-weight families.

**Architecture Flow**

```text
[15T Curated & Judge-Filtered Tokens]
          │
          ▼
[16,000-GPU Dense 405B Pretraining]
          │
          ▼
[SFT + Rejection + DPO Post-Training]
          │
          ▼
[Open Frontier Reasoning & Tool Use]
```

:::

