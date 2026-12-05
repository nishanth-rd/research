# AI & Foundations — Spotlight Concepts

<Badge type="info" text="High-Attention Architectures, RL Recipes & Serving Systems (2026+)" />

Master the highest-leverage mechanisms driving frontier AI today—from MLA and Mamba-3 to RLVR/DAPO, disaggregated serving, and hardware-aware kernels.

## 1. Modern Attention & KV-Cache Compression (MLA, GQA, PagedAttention)

- Multi-Head Latent Attention (MLA): Learn how projecting keys and values into a low-rank shared latent vector cuts KV-cache size by >90% while preserving representational capacity via decoupled RoPE.
- Grouped-Query Attention (GQA): Understand how sharing key-value heads across query groups balances Multi-Head expressivity against Multi-Query memory bandwidth.
- PagedAttention Virtual Memory: Study how breaking contiguous KV allocations into fixed-size blocks eliminates internal/external fragmentation and enables copy-on-write beam/prefix sharing.
- Sliding Window & Interleaved Global Attention: Explore how alternating local window layers with periodic global layers bounds attention memory without sacrificing long-range coherence.
- Prefix Cache Reuse & Radix Trees: Master how production engines cache shared system prompts and multi-turn histories across DRAM and SSD tiers to slash Time-to-First-Token.

## 2. Sub-Quadratic & Hybrid Sequence Modeling (Mamba-2/3, Linear Attention)

- State Space Duality (SSD): Understand the mathematical equivalence between structured selective SSMs and causal linear attention, enabling fast tensor-core matrix multiplications during training.
- Mamba-3 Complex State & MIMO Recurrence: Learn how complex-valued state updates and Multi-Input, Multi-Output formulations enrich state tracking while halving required state size.
- Tile-Based Lightning Linear Attention: Study how chunked intra-block quadratic + inter-block linear updates achieve O(1) inference memory across 4M+ token contexts.
- Hybrid Mamba-Transformer Interleaving: Discover why placing full attention layers every 6–8 SSM layers captures exact associative recall while retaining 3x+ throughput.
- Recurrent State vs. KV-Cache Trade-Offs: Analyze when fixed-size recurrent states outperform growing KV caches and where hybrid routing wins on retrieval benchmarks.

## 3. Sparse Mixture-of-Experts & Low-Precision Systems (MoE, FP8/FP4, DualPipe)

- Fine-Grained & Shared-Expert MoE Routing: Learn how routing tokens to top-K small specialized experts alongside always-active shared experts improves specialization and stability.
- Auxiliary-Loss-Free Load Balancing: Study dynamic bias updates that keep expert utilization balanced across GPUs without degrading language modeling loss.
- DualPipe Bidirectional Pipeline Overlap: Understand how overlapping forward/backward computation chunks with all-to-all expert dispatch hides cross-node communication latency.
- FP8 & NVFP4 Mixed-Precision Scaling: Master fine-grained tile/block quantization scaling factors that allow 8-bit and 4-bit matrix math without gradient divergence.
- Multi-Token Prediction (MTP) Heads: Explore how predicting t+1, t+2 tokens jointly enriches training representations and doubles speculative inference speed.

## 4. Reinforcement Learning for Reasoning & Alignment (RLVR, DAPO, DPO, PRMs)

- Rule-Based RLVR & Reasoning Emergence: Study how training with deterministic outcome verifiers induces self-reflection, hypothesis testing, and backtracking without SFT chain-of-thought.
- DAPO Stabilization Techniques: Learn why Clip-Higher prevents entropy collapse, Dynamic Sampling removes zero-gradient rollouts, and token-level loss stabilizes long reasoning RL.
- HybridFlow (verl) Distributed RL Execution: Understand how decoupling single-controller RL orchestration from multi-controller rollout/training engines delivers up to 20x throughput gains.
- Direct Preference Optimization (DPO) & Iterative Alignment: Master the closed-form reward-policy equivalence that eliminates separate PPO value networks for preference tuning.
- Process Reward Models (PRMs) & Self-Judging: Explore Monte Carlo rollout labeling (Math-Shepherd) and LLM-as-a-Judge self-rewarding loops for step-level verification.

## 5. High-Throughput Serving & Hardware-Aware Kernels (Disaggregation, FlashAttention)

- Prefill-Decode Disaggregation (DistServe & Mooncake): Learn why isolating compute-bound prefill nodes from bandwidth-bound decode nodes eliminates TTFT/TPOT interference.
- Overload-Aware Scheduling & Early Rejection: Study how KVCache-centric conductors route requests by prefix locality and shed excess load cleanly to protect latency SLOs.
- FlashAttention-2 & FlashAttention-3 Mechanics: Understand online softmax tiling, sequence-length work partitioning, and Hopper asynchronous TMA + warp specialization.
- QLoRA, NF4 & Paged Optimizers: Master quantile-optimal 4-bit normal float storage, double quantization, and CPU-offloaded optimizer states for single-GPU fine-tuning.
- Compute-Optimal Chinchilla Scaling Ratios: Internalize how balancing parameter counts against high-quality token budgets prevents undertrained, oversized deployments.

## 6. Data Curation, Distillation & Multimodal Unification

- Cluster-Scale Deduplication & Educational Filtering: Study MinHash deduplication and classifier-based quality scoring (FineWeb-Edu) that dramatically raise downstream reasoning per FLOP.
- Explanation-Trace & Synthetic Textbook Distillation: Learn how teacher reasoning traces (Orca) and multi-agent debate textbooks (Phi-4) compress frontier intelligence into 14B–32B models.
- End-to-End Speech Tokenization: Explore how unified text-audio transformers tokenize waveforms directly to achieve sub-200ms conversational voice latency.
- Dynamic High-Resolution Vision Tiling: Understand how adaptive image cropping and token-pooling compression enable VLMs to parse dense charts, PDFs, and multi-image contexts.
- 3D Spatio-Temporal Diffusion Transformers (DiT): Learn how patchified spatio-temporal attention replaces U-Nets to scale physically coherent 1080p generative video.

