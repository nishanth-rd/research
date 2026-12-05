# AI & Foundations (2026) — Q4 (a)

<Badge type="tip" text="4 entries" />

## DeepSeek-V3: Multi-Head Latent Attention (MLA) and DualPipe Parallelism

<Badge type="tip" text="2026" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** DeepSeek-AI Research Team (Chen, Zhao, et al.)  
**Tags:** `MoE` `MLA` `DualPipe` `FP8 Training`  
**Link:** [https://arxiv.org/abs/2412.19437](https://arxiv.org/abs/2412.19437)

Pioneers Multi-Head Latent Attention to compress KV cache memory by over 90% while maintaining frontier reasoning.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: DeepSeek-V3 is a 671B parameter Mixture-of-Experts model that activates only 37B parameters per token, making it vastly cheaper to run than dense alternatives.
- Core Novelty & Architecture: Compresses Key-Value cache into a low-rank latent vector (MLA) and overlaps pipeline computation with inter-GPU communication (DualPipe).
- Empirical Results & Impact: Matches closed frontier model benchmarks at a fraction of training and inference costs, proving architectural efficiency beats brute hardware scale.

**Core Objective**

- Train and serve a 671B-parameter Mixture-of-Experts model with dramatically reduced KV-cache memory and cross-node communication overhead.
- Match closed frontier reasoning quality using architectural efficiency and FP8 training rather than brute-force dense compute.

**Key Outcomes**

- Activates only 37B of 671B total parameters per token via sparse MoE routing while compressing KV cache into a low-rank latent vector (MLA).
- Matches closed frontier benchmarks at a fraction of training and inference costs using DualPipe computation-communication overlap.

**Future Scope**

- Combining MLA latent compression with ultra-long-context agent memory and adaptive dynamic expert budgets per token.
- Extending FP8 mixed-precision training pipelines toward FP4 hardware kernels on next-generation datacenter clusters.

**Important Concepts**

- Multi-Head Latent Attention (MLA): Compresses Key-Value tensors into a shared low-rank latent vector to slash inference RAM.
- DualPipe Parallelism: Bidirectional pipeline schedule overlapping forward/backward compute with inter-GPU expert all-to-all transfers.
- Sparse 671B/37B MoE + FP8 Training: Separates total parameter capacity from active per-token FLOPs under 8-bit floating-point arithmetic.

**Why Read & Learn**

- MLA and DualPipe represent modern blueprints for breaking the KV-cache memory wall and cross-node MoE communication bottleneck.
- Demonstrates how co-designing attention compression, MoE routing, and low-precision systems yields frontier performance economically.

**Architecture Flow**

```text
[Input Token Embeddings]
          │
          ▼
[MLA Low-Rank KV Latent Projection]
          │
          ▼
[Sparse MoE Router (37B/671B Active)]
          │
          ▼
[DualPipe Overlapped FP8 Pipeline]
```

:::

## Qwen2.5-Max: Extreme Scaling of Foundation Models on Synthetic Data Foundations

<Badge type="tip" text="2026" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" />

**Authors:** Alibaba Qwen Team  
**Tags:** `Qwen` `MoE Scaling` `Synthetic Alignment` `STEM Reasoning`  
**Link:** [https://arxiv.org/abs/2412.15115](https://arxiv.org/abs/2412.15115)

Pushes open MoE scaling to new frontiers with dense synthetic data filtering and high-precision reasoning alignments.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: A flagship model scaling up to hundreds of billions of parameters, excelling across coding, science, and mathematics while beating previous industry open benchmarks.
- Core Novelty & Architecture: Large-scale MoE router load balancing paired with high-yield automated data synthesis and multi-stage preference optimization.
- Empirical Results & Impact: Ranked at the top of competitive arena leaderboards for open-weight foundation models, rivaling proprietary tier-1 cloud engines.

**Core Objective**

- Scale open-weight Mixture-of-Experts foundation models using high-yield synthetic data filtering and multi-stage preference alignment.
- Push open-weight coding, mathematics, and STEM reasoning performance to parity with tier-1 proprietary cloud models.

**Key Outcomes**

- Ranked at the top of competitive arena leaderboards for open-weight foundation models across coding, science, and mathematics.
- Demonstrated that automated data synthesis paired with balanced MoE routing rivals proprietary tier-1 engines.

**Future Scope**

- Integrating verifiable test-time RL directly atop large-scale synthetic MoE pretraining checkpoints.
- Reducing synthetic data homogenization and improving diversity in open STEM pretraining pipelines.

**Important Concepts**

- Large-Scale MoE Router Balancing: Stabilizes expert load distribution across hundreds of billions of parameters.
- Automated Synthetic Data Filtering: Curates high-signal STEM and coding training distributions at scale.
- Multi-Stage Preference Optimization: Refines instruction following and reasoning precision after pretraining.

**Why Read & Learn**

- Demonstrates how data curation quality and MoE load balancing jointly drive leaderboard-leading open models.
- Useful reference for understanding the transition from dense scaling to synthetic-aligned MoE.

**Architecture Flow**

```text
[Filtered Web + Synthetic STEM Data]
          │
          ▼
[Load-Balanced MoE Pretraining]
          │
          ▼
[Multi-Stage Preference Alignment]
          │
          ▼
[Frontier Coding & STEM Inference]
```

:::

## NVIDIA Nemotron 3: Efficient and Open Intelligence with Hybrid Mamba-Transformer MoE

<Badge type="tip" text="2026" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="industry dev attention" /> <Badge type="info" text="top researchers" />

**Authors:** Aaron Blakeman, NVIDIA Research & Engineering Team  
**Tags:** `Nemotron 3` `Hybrid MoE` `Mamba-Transformer` `NVFP4`  
**Link:** [https://arxiv.org/abs/2512.20856](https://arxiv.org/abs/2512.20856)

Open-weight Nano, Super, and Ultra family pairing Mixture-of-Experts with Mamba-Transformer layers and 1M-token context.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Combines linear-time Mamba blocks with attention and Mixture-of-Experts routing so open models handle million-token agent workflows at high serving throughput.
- Core Novelty & Architecture: Incorporates LatentMoE routing, NVFP4 low-precision training, Multi-Token Prediction (MTP), and multi-environment reinforcement learning for tool use and reasoning budget control.
- Empirical Results & Impact: Delivers strong agentic reasoning and long-context throughput across Nano, Super, and Ultra tiers for enterprise self-hosting.

**Core Objective**

- Build an efficient open-weight model family (Nano, Super, Ultra) uniting Mamba sequence efficiency, Transformer recall, and MoE routing.
- Support million-token agentic workflows with controllable reasoning budgets and low-precision NVFP4 execution.

**Key Outcomes**

- Delivered strong agentic reasoning and 1M-token context throughput across Nano, Super, and Ultra tiers for enterprise self-hosting.
- Unified LatentMoE routing, NVFP4 training, Multi-Token Prediction (MTP), and multi-environment RL in one open family.

**Future Scope**

- Automated dynamic routing across Nano/Super/Ultra tiers with shared MTP speculative verification.
- Extending multi-environment RL to persistent long-horizon software and enterprise tool sandboxes.

**Important Concepts**

- Hybrid Mamba-Transformer MoE: Blends linear-time Mamba blocks with attention layers and LatentMoE routing.
- NVFP4 Low-Precision Training: Trains foundation weights in 4-bit floating-point format for major throughput gains.
- Multi-Token Prediction (MTP) & Budget RL: Accelerates decoding and enables controllable agent reasoning depth.

**Why Read & Learn**

- Showcases how modern production models combine hybrid SSM-attention, LatentMoE, NVFP4, and MTP in a single stack.
- Provides practical architectural lessons for self-hosting high-throughput million-token agents.

**Architecture Flow**

```text
[1M-Token Agent Context]
          │
          ▼
[Mamba + Attention + LatentMoE (NVFP4)]
          │
          ▼
[Multi-Token Prediction (MTP) Head]
          │
          ▼
[Budget-Controlled Agentic Output]
```

:::

## GLM-4-Voice: Towards Real-Time End-to-End Speech Reasoning and Generation

<Badge type="tip" text="2026" /> <Badge type="info" text="opensource model" />

**Authors:** Zhipu AI & Tsinghua University  
**Tags:** `Speech AI` `Voice-to-Voice` `Low Latency` `End-to-End`  
**Link:** [https://arxiv.org/abs/2412.02612](https://arxiv.org/abs/2412.02612)

Direct audio-to-audio foundation model processing human intonation and emotion with sub-200ms conversational latency.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Replaces the clunky three-step voice assistant pipeline (speech-to-text, LLM, text-to-speech) with one single brain that hears and speaks directly like a human.
- Core Novelty & Architecture: Directly tokenizes audio waveforms into continuous discrete audio tokens, co-training text and speech in a single unified transformer decoder.
- Empirical Results & Impact: Delivers human-like interruption handling, emotional inflection, and sub-200ms latency, transforming real-time AI customer service and translation.

**Core Objective**

- Replace slow three-stage cascaded voice pipelines (ASR -> LLM -> TTS) with a unified end-to-end speech reasoning model.
- Enable real-time conversational turn-taking, emotion sensitivity, and interruption handling at sub-200ms latency.

**Key Outcomes**

- Tokenized audio waveforms into discrete audio tokens co-trained with text inside a single unified transformer decoder.
- Delivered sub-200ms conversational latency with natural emotional inflection and human-like interruption handling.

**Future Scope**

- Scaling end-to-end speech-text models to noisy multi-speaker environments and low-resource dialects.
- Compressing speech tokenizers for real-time on-device voice assistants without cloud round-trips.

**Important Concepts**

- Unified Audio-Text Transformer: Processes and generates discrete speech tokens and text in one shared decoder.
- Waveform-to-Token Discretization: Captures prosody, intonation, and acoustic cues lost in text-only transcription.
- Sub-200ms Full-Duplex Turn-Taking: Eliminates cascaded ASR/TTS serialization delays.

**Why Read & Learn**

- Explains why native speech tokenization outperforms legacy ASR-LLM-TTS pipelines in latency and expressiveness.
- Essential reference for building real-time voice agents and live translation systems.

**Architecture Flow**

```text
[Raw Speech Audio Waveform]
          │
          ▼
[Discrete Audio Tokenizer]
          │
          ▼
[Unified Text-Speech Transformer]
          │
          ▼
[Sub-200ms Emotional Speech Output]
```

:::

