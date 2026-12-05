# AI & Foundations (2024) — General

<Badge type="tip" text="2 entries" />

## Llama 3: Open Weights Foundation Architectures and Benchmark Leadership

<Badge type="tip" text="2024" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Meta AI Team  
**Tags:** `Llama 3` `Open Weights` `GQA` `15T Tokens`  
**Link:** [https://ai.meta.com/blog/meta-llama-3/](https://ai.meta.com/blog/meta-llama-3/)

Pre-trained on 15 trillion tokens with an expanded 128K vocabulary, establishing new open-weights benchmarks.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: The initial release of Llama 3 in 8B and 70B sizes that redefined how capable open models can be on coding, reasoning, and instruction following.
- Core Novelty & Architecture: Uses a dense transformer with Grouped-Query Attention (GQA) and a large 128,256 token tiktoken vocabulary, pre-trained on high-yield filtered data.
- Empirical Results & Impact: The 8B model matched or exceeded older 70B models, making frontier capabilities accessible to individual laptops and local developers.

**Core Objective**

- Redefine capability ceilings for compact open-weight 8B and 70B foundation models through massive high-quality token scaling.
- Improve tokenization efficiency and inference bandwidth via an expanded vocabulary and Grouped-Query Attention.

**Key Outcomes**

- Pre-trained dense GQA transformers with a 128,256-token tiktoken vocabulary on 15 trillion high-yield filtered tokens.
- The 8B variant matched or exceeded older 70B models, bringing strong reasoning and coding to individual laptops.

**Future Scope**

- Extending 8B/70B dense checkpoints to long-context RoPE scaling, multimodal adapters, and tool-use alignment.
- Serving 8B-class architectures quantized on-device via mobile NPUs and unified-memory workstations.

**Important Concepts**

- 15T-Token Overtraining: Pushes well past Chinchilla token ratios to maximize small-model inference intelligence.
- Grouped-Query Attention (GQA): Reduces KV-cache footprint across all layers including the 8B size.
- 128K Tiktoken Vocabulary: Compresses English, multilingual, and code tokens more efficiently per forward pass.

**Why Read & Learn**

- Showed that intentionally overtraining 8B models on 15T clean tokens transforms local-device AI capability.
- Standard baseline architecture behind thousands of fine-tuned open models and enterprise adapters.

**Architecture Flow**

```text
[15T Filtered Pretraining Tokens]
          │
          ▼
[128K Tiktoken Tokenizer]
          │
          ▼
[Dense Transformer + GQA (8B / 70B)]
          │
          ▼
[High-Efficiency Open Inference]
```

:::

## Mixtral 8x22B: Open-Weights Sparse Mixture-of-Experts with 39B Active Parameters

<Badge type="tip" text="2024" /> <Badge type="info" text="opensource model" />

**Authors:** Mistral AI Team  
**Tags:** `Mixtral 8x22B` `Sparse MoE` `Open Weights` `Native Function Calling`  
**Link:** [https://mistral.ai/news/mixtral-8x22b/](https://mistral.ai/news/mixtral-8x22b/)

A 141-billion parameter open Sparse MoE model that activates 39B parameters per token with 64K context window.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: A massive open Mixture-of-Experts model that routes text between 8 specialized experts, offering near-frontier intelligence at high operational speeds.
- Core Novelty & Architecture: Employs top-2 routing across 8 experts of 22B parameters each, trained with native multi-lingual support and precise JSON structured output generation.
- Empirical Results & Impact: Established top-tier open performance on mathematical reasoning, multilingual translation, and complex tool calling.

**Core Objective**

- Scale open-weight Sparse Mixture-of-Experts models to 141B total parameters while keeping active per-token compute at 39B.
- Combine multilingual strength, mathematical reasoning, and native structured function calling in a 64K-context open model.

**Key Outcomes**

- Implemented top-2 routing across 8 experts (22B parameters each) with a 64K context window and native JSON/tool calling.
- Established top-tier open-weight performance across math reasoning, multilingual translation, and API tool execution.

**Future Scope**

- Moving from coarse 8-expert routing toward finer-grained 64+ expert topologies with shared always-on experts.
- Integrating speculative decoding and FP8/INT4 MoE quantization for low-latency enterprise serving.

**Important Concepts**

- 8x22B Sparse MoE (39B Active): Activates only two of eight expert FFNs per token to sustain fast inference.
- Native Function & JSON Calling: Trained directly for structured API schemas and tool invocation.
- 64K Multilingual Context: Handles long cross-lingual enterprise and coding tasks.

**Why Read & Learn**

- Key milestone demonstrating how 141B Sparse MoE models deliver 39B-level latency with frontier knowledge capacity.
- Highlights the practical value of native structured JSON and function-calling alignment.

**Architecture Flow**

```text
[64K Multilingual / Code Prompt]
          │
          ▼
[Top-2 Router (Selects 2 of 8 Experts)]
          │
          ▼
[Active 39B / Total 141B MoE Compute]
          │
          ▼
[Structured JSON & Tool-Call Output]
```

:::

