# AI & Foundations (2024) — Q1 (a)

<Badge type="tip" text="4 entries" />

## DistServe: Disaggregating Prefill and Decoding for Goodput-Optimized LLM Serving

<Badge type="tip" text="2024" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Yinmin Zhong, Shengyu Liu, Junda Chen, Xin Jin, Hao Zhang, et al.  
**Tags:** `DistServe` `Prefill-Decode Split` `LLM Serving` `Goodput`  
**Link:** [https://arxiv.org/abs/2401.09670](https://arxiv.org/abs/2401.09670)

Pioneers assigning separate GPU pools and parallelism strategies to prefill versus decoding phases to eliminate TTFT/TPOT interference.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Mixing prompt-reading and word-generation on the same GPU causes latency spikes; DistServe splits them onto dedicated GPUs tuned for each phase.
- Core Novelty & Architecture: Formulates goodput optimization under independent Time-to-First-Token (TTFT) and Time-Per-Output-Token (TPOT) SLOs via bandwidth-aware placement.
- Empirical Results & Impact: Delivered up to 7.4x higher request rate meeting strict latency SLOs compared to unified batching engines.

**Core Objective**

- Stop prefill computation spikes from degrading token-generation latency in colocated continuous-batching LLM servers.
- Optimize goodput separately for Time-to-First-Token (TTFT) and Time-Per-Output-Token (TPOT) SLOs.

**Key Outcomes**

- Disaggregated prefill and decoding onto separate GPU pools with independent parallelism strategies tailored to each phase.
- Delivered up to 7.4x higher request rate meeting strict latency SLOs compared to unified colocated batching engines.

**Future Scope**

- Dynamic autoscaling of prefill-to-decode GPU ratios under shifting prompt/output length distributions.
- Tighter interconnect compression to minimize KV-cache transfer overhead between disaggregated pools.

**Important Concepts**

- Prefill-Decode Disaggregation: Separates compute-bound prompt processing from memory-bandwidth-bound autoregressive decoding.
- Phase-Specific Parallelism: Uses tensor/pipeline parallelism tuned differently for TTFT vs. TPOT targets.
- Goodput Optimization: Maximizes requests/sec that satisfy both TTFT and TPOT SLO constraints simultaneously.

**Why Read & Learn**

- The foundational paper behind modern disaggregated LLM serving architectures across cloud providers.
- Clarifies the fundamental hardware asymmetry between prompt prefill and token decoding.

**Architecture Flow**

```text
[User Request Queue]
          │
          ▼
[Prefill GPU Pool (TTFT-Optimized)]
          │  (KV Cache Transfer)
          ▼
[Decode GPU Pool (TPOT-Optimized)]
          │
          ▼
[Low-Jitter Streamed Tokens]
```

:::

## Jamba: A Hybrid Transformer-Mamba Language Model

<Badge type="tip" text="2024" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" />

**Authors:** Opher Lieber, Barak Lenz, et al. (AI21 Labs)  
**Tags:** `Jamba` `Hybrid Architecture` `Mamba-Transformer` `MoE`  
**Link:** [https://arxiv.org/abs/2403.19887](https://arxiv.org/abs/2403.19887)

The first production-grade hybrid architecture combining Mamba state-space blocks with Transformer attention and MoE.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Transformers have great memory recall but use too much RAM; Mamba uses minimal RAM but sometimes struggles with complex recall. Jamba combines both into one unified architecture.
- Core Novelty & Architecture: Interleaves Transformer attention layers (1 out of every 8 layers) with Mamba state-space blocks and sparse MoE feedforward layers across 52B parameters.
- Empirical Results & Impact: Delivers 3x faster throughput on long contexts compared to pure Transformer baselines while fitting inside a single 80GB GPU.

**Core Objective**

- Combine Transformer attention's exact recall strength with Mamba's low-memory linear sequence processing in a single production LLM.
- Scale long-context throughput while fitting the model cleanly inside commodity single-GPU 80GB memory budgets.

**Key Outcomes**

- Interleaved Transformer attention layers (1 of every 8 layers) with Mamba SSM blocks and sparse MoE across 52B parameters.
- Delivered 3x faster throughput on long contexts than pure Transformer baselines while fitting on a single 80GB GPU.

**Future Scope**

- Tuning attention-to-Mamba interleaving ratios and pairing hybrid blocks with MLA or quantized KV caches.
- Scaling hybrid SSM-MoE backbones to multi-million-token enterprise document synthesis and agent memory.

**Important Concepts**

- Interleaved Mamba-Transformer (7:1): Retains exact associative recall using sparse periodic attention layers.
- MoE + SSM Integration: Adds sparse parameter capacity on top of linear-time sequence blocks.
- Long-Context Memory Efficiency: Cuts KV-cache growth by ~8x compared to all-attention models.

**Why Read & Learn**

- First production-grade proof that interleaving Mamba and Attention solves both KV-cache bloat and SSM recall limits.
- Blueprint for modern hybrid architectures across cloud and enterprise models.

**Architecture Flow**

```text
[Long Context Input]
          │
          ▼
[7x Mamba State-Space + MoE Layers]
          │
          ▼
[1x Periodic Transformer Attention]
          │
          ▼
[3x Throughput on Single 80GB GPU]
```

:::

## Command R: Retrieval-Augmented Generation at Production Scale

<Badge type="tip" text="2024" /> <Badge type="info" text="top researchers" />

**Authors:** Cohere Research  
**Tags:** `RAG` `Tool Use` `Grounded Generation` `Enterprise`  
**Link:** [https://arxiv.org/abs/2403.04132](https://arxiv.org/abs/2403.04132)

A 35B parameter model built specifically for low-latency retrieval-augmented generation and verifiable citation outputs.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: A specialized enterprise model designed to search databases and answer questions with exact citations, cutting down hallucination rates.
- Core Novelty & Architecture: Fine-tuned directly on search query synthesis, document ranking, and grounded generation with token-level source attribution.
- Empirical Results & Impact: Provided enterprises with an affordable, accurate, and inspectable alternative to giant closed API models for internal search.

**Core Objective**

- Build a practical 35B-parameter enterprise model optimized specifically for low-latency Retrieval-Augmented Generation (RAG).
- Reduce enterprise hallucinations via verifiable token-level source citations.

**Key Outcomes**

- Fine-tuned directly on search query synthesis, document ranking, and grounded generation with token-level attribution.
- Provided enterprises an accurate, inspectable, and affordable alternative to giant closed APIs for internal search.

**Future Scope**

- Scaling citation-grounded RAG from 35B single-turn search to multi-step agentic workflows (as in Command R+).
- Extending verifiable attribution across private SQL databases, spreadsheets, and multimodal PDFs.

**Important Concepts**

- Search Query Synthesis & Reranking: Integrates retrieval query generation and passage scoring into model behavior.
- Token-Level Source Attribution: Links generated claims directly to retrieved snippet spans.
- 35B Enterprise Latency Target: Balances grounded accuracy with low-cost private VPC hosting.

**Why Read & Learn**

- Clarifies how RAG performance improves dramatically when the generator is post-trained specifically for search and citation.
- Great reference for designing verifiable, auditable enterprise search systems.

**Architecture Flow**

```text
[User Question -> Query Synthesis]
          │
          ▼
[Document Retrieval & Reranking]
          │
          ▼
[35B Grounded Generator]
          │
          ▼
[Cited Response w/ Span Attribution]
```

:::

## StarCoder 2 and The Stack v2: The Next Generation of Open Code LLMs

<Badge type="tip" text="2024" /> <Badge type="info" text="opensource model" />

**Authors:** Anton Lozhkov, Raymond Li, Loubna Ben Allal, et al. (BigCode Project)  
**Tags:** `StarCoder2` `The Stack v2` `Open Governance` `Code LLMs`  
**Link:** [https://arxiv.org/abs/2402.19173](https://arxiv.org/abs/2402.19173)

Trained on 600+ programming languages from The Stack v2 with full transparency and open dataset governance.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: A transparent, legally compliant open-source coding model family built by a global research coalition to advance trustworthy code generation.
- Core Novelty & Architecture: Trained on The Stack v2 (over 900B tokens across 619 programming languages) with an opt-out mechanism for open-source software developers.
- Empirical Results & Impact: The 15B StarCoder2 model matched older 33B code models while setting a gold standard for open ethical AI training datasets.

**Core Objective**

- Advance transparent, ethically governed open-source code LLMs trained across 600+ programming languages.
- Respect open-source developer opt-outs while surpassing larger legacy coding models.

**Key Outcomes**

- Trained on The Stack v2 (over 900B tokens across 619 programming languages) with formal developer opt-out governance.
- The 15B StarCoder2 model matched older 33B code models while setting an open benchmark for ethical dataset transparency.

**Future Scope**

- Expanding openly governed code corpora with execution-verified unit tests, issue threads, and repository commit graphs.
- Combining transparent open code backbones with RLVR for autonomous bug repair.

**Important Concepts**

- The Stack v2 (619 Languages): Broad multi-language code corpus spanning 900B+ curated tokens.
- Open Dataset Governance & Opt-Out: Provides full provenance and mechanism for maintainers to exclude repositories.
- Compact 15B Code Efficiency: Matches 33B predecessors via cleaner code curation and training recipes.

**Why Read & Learn**

- Sets the gold standard for legal compliance, provenance transparency, and community governance in open AI datasets.
- Shows that cleaner curated code corpora allow 15B models to match 33B baselines.

**Architecture Flow**

```text
[The Stack v2 (900B+, 619 Langs)]
          │
          ▼
[Opt-Out Governance & Dedup Filters]
          │
          ▼
[StarCoder2 Transformer (Up to 15B)]
          │
          ▼
[Transparent Multi-Lang Code Gen]
```

:::

