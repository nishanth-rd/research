# Edge & Micro-Inference (2024) — Q1 (a)

<Badge type="tip" text="4 entries" />

## MobileLLM: Optimizing Sub-Billion Parameter Language Models for On-Device Use Cases

<Badge type="tip" text="2024" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Zechun Liu, Changsheng Zhao, Forrest Iandola, et al. (Meta AI)  
**Tags:** `MobileLLM` `On-Device AI` `Deep-and-Thin` `Weight Sharing`  
**Link:** [https://arxiv.org/abs/2402.14905](https://arxiv.org/abs/2402.14905)

Proves that deep-and-thin architectures and embedding weight-sharing beat wide architectures on edge processors.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Investigates how to design sub-billion parameter models specifically for smartphones, finding that tall, narrow models execute faster than short, wide ones.
- Core Novelty & Architecture: Prioritizes deep-and-thin architectures with cross-layer parameter sharing, maximizing compute per byte of memory read from phone DRAM.
- Empirical Results & Impact: Outperforms prior sub-billion models with under 100ms first-token latency, serving as the basis for on-device keyboard intelligence.

**Core Objective**

- Design sub-billion-parameter language models specifically optimized for smartphone DRAM bandwidth and cache constraints.
- Challenge standard wide-and-shallow transformer scaling laws at the &lt;1B edge parameter regime.

**Key Outcomes**

- Proves deep-and-thin architectures with embedding sharing outperform wide architectures on mobile processors.
- Achieves under 100ms first-token latency, forming a core foundation for on-device keyboard and assistant intelligence.

**Future Scope**

- Combining deep-and-thin topologies with early-exit layers for dynamic latency-accuracy adaptation.
- Co-optimizing sub-billion architectures for hardware-native ternary and 4-bit NPU registers.

**Important Concepts**

- Deep-and-Thin Architecture: Maximizes layer depth while narrowing width to boost expressivity under fixed parameter budgets.
- Cross-Layer Embedding & Weight Sharing: Reuses embedding/projection matrices to minimize DRAM footprint.
- Compute-per-Byte Efficiency: Optimizes layer ratios specifically for smartphone memory bandwidth.

**Why Read & Learn**

- Landmark paper proving edge LLM scaling laws differ fundamentally from datacenter scaling laws.
- Essential for ML architects designing sub-billion models for keyboards, wearables, and mobile OS triggers.

**Architecture Flow**

```text
[Mobile Text Input]
           │
           ▼
[Shared Token Embedding Table]
           │
           ▼
[Deep-and-Thin Transformer Stack]
           │ (Cross-Layer Parameter Sharing)
           ▼
[<100ms First-Token Edge Output]
```

:::

## SliceGPT: Compress Large Language Models by Deleting Weight Columns

<Badge type="tip" text="2024" /> <Badge type="info" text="top researchers" />

**Authors:** Saleh Ashkboos, Maximilian L. Croci, Marcelo Gennari do Nascimento, et al. (Microsoft Research)  
**Tags:** `SliceGPT` `Structured Pruning` `Computational Invariance` `Zero-Retraining`  
**Link:** [https://arxiv.org/abs/2401.15024](https://arxiv.org/abs/2401.15024)

Deletes entire columns of weight matrices using computational invariance, speeding up inference without sparse accelerators.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Most pruning methods leave sparse 'holes' that normal computer processors cannot run fast. SliceGPT slices away entire rows and columns so the model is smaller and runs faster on plain hardware.
- Core Novelty & Architecture: Exploits computational invariance in transformer linear layers via orthogonal matrix transformations, allowing dense matrix reduction.
- Empirical Results & Impact: Removes up to 25% of model weights while retaining 99% zero-shot accuracy, delivering immediate hardware throughput speedups.

**Core Objective**

- Compress large language models by deleting entire rows and columns of weight matrices rather than creating sparse holes.
- Achieve immediate wall-clock inference speedups on standard dense matrix hardware without retraining.

**Key Outcomes**

- Removes up to 25% of model weights while retaining 99% of zero-shot benchmark accuracy.
- Delivers immediate hardware throughput speedups because remaining matrices stay completely dense.

**Future Scope**

- Combining orthogonal computational invariance slicing with 4-bit post-training quantization for compound edge savings.
- Automating per-layer slice ratios tuned to specific mobile NPU tile alignments.

**Important Concepts**

- Computational Invariance: Rotating activations and weights with orthogonal matrices leaves transformer outputs mathematically unchanged.
- Principal Component Slicing: Reorders dimensions by variance (PCA) before slicing off the least-informative columns.
- Dense Structured Pruning: Shrinks hidden dimensions uniformly so standard BLAS/GPU kernels accelerate immediately.

**Why Read & Learn**

- Solves the classic pruning trap where unstructured sparsity saves disk space but runs no faster on real hardware.
- A beautiful linear-algebra insight showing how orthogonal basis transformations unlock dense model compression.

**Architecture Flow**

```text
[Pretrained Transformer Linear Layers]
           │
           ▼ (Orthogonal PCA Rotation)
[Variance-Ordered Weight Matrices]
           │
           ▼ (Delete Low-Variance Columns)
[Smaller Dense Matrices (-25% Weights)]
           │
           ▼
[Standard Hardware Speedup (99% Acc.)]
```

:::

## Break the Sequential Dependency of LLM Inference Using Lookahead Decoding

<Badge type="tip" text="2024" /> <Badge type="info" text="top researchers" />

**Authors:** Yichao Fu, Peter Bailis, Ion Stoica, Hao Zhang (UC Berkeley)  
**Tags:** `Lookahead Decoding` `Parallel Decoding` `Zero Extra Memory` `Speedup`  
**Link:** [https://arxiv.org/abs/2402.02057](https://arxiv.org/abs/2402.02057)

Generates multiple tokens per step without requiring a draft model or auxiliary neural networks.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Speeds up AI text generation on phones by looking ahead and predicting multiple candidate words simultaneously without needing a second helper model.
- Core Novelty & Architecture: Implements Jacobi iteration-like parallel branch generation and verification directly in the base model's attention masks.
- Empirical Results & Impact: Delivers 1.5x–2.3x speedups on consumer laptops and edge devices without consuming extra RAM.

**Core Objective**

- Break the strictly sequential token-by-token bottleneck of autoregressive LLM inference on laptops and edge devices.
- Accelerate decoding without requiring a separate draft model or extra neural network parameters in RAM.

**Key Outcomes**

- Delivers 1.5x–2.3x decoding speedups on consumer laptops and edge hardware.
- Requires zero auxiliary draft-model memory while preserving exact target-model output distribution.

**Future Scope**

- Combining lookahead n-gram pools with quantized KV caches for deeper multi-token verification on mobile GPUs.
- Adapting dynamic window sizes to match domain predictability such as code completion versus open chat.

**Important Concepts**

- Jacobi Iteration Parallel Decoding: Solves future token positions simultaneously as fixed-point parallel equations.
- Two-Branch Attention Mask: Runs a lookahead branch to generate candidate n-grams and a verification branch in one pass.
- Zero-Extra-RAM N-Gram Cache: Stores promising multi-token continuations directly from prior forward passes.

**Why Read & Learn**

- Proves you can achieve speculative-style parallel token speedups without paying the RAM cost of a second draft model.
- Highly valuable technique for tightly memory-constrained edge devices where even a 100M draft model is costly.

**Architecture Flow**

```text
[Current Context + N-Gram Pool]
           │
           ▼ (Single Forward Pass Mask)
  ┌────────┴────────┐
  ▼                 ▼
[Lookahead]    [Verify Branch]
  │                 │
  └────────┬────────┘
           ▼
[Accept Multiple Tokens (1.5x–2.3x)]
```

:::

## Deploying Sub-Billion LLMs on Micro-Processors and Single-Board Computers

<Badge type="tip" text="2024" /> <Badge type="info" text="top researchers" />

**Authors:** Open Embedded Intelligence Project  
**Tags:** `Embedded AI` `Single-Board` `Raspberry Pi` `Edge Deployment`  
**Link:** [https://arxiv.org/abs/2401.02385](https://arxiv.org/abs/2401.02385)

Practical engineering methodologies for deploying 1.1B models on $35 Raspberry Pi single-board computers.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: A step-by-step technical blueprint showing how to run responsive AI voice and text models on cheap $35 credit-card-sized computers.
- Core Novelty & Architecture: Memory-mapped file streaming (mmap) combined with 4-bit integer SIMD vectorization across quad-core ARM Cortex-A72 processors.
- Empirical Results & Impact: Achieved sustainable 18 tokens/sec on Raspberry Pi 4/5 hardware drawing less than 5 watts of wall power.

**Core Objective**

- Provide a practical engineering methodology for running responsive 1.1B language models on low-cost $35 single-board computers.
- Eliminate server dependencies and high power draw in embedded voice and text deployments.

**Key Outcomes**

- Achieves sustainable 18 tokens/sec inference for 1.1B models on Raspberry Pi 4/5 hardware.
- Operates within a strict power envelope under 5 watts of wall power.

**Future Scope**

- Combining memory-mapped 4-bit execution with low-power USB or M.2 NPU co-processors on embedded gateways.
- Optimizing cold-boot and deterministic real-time scheduling for industrial single-board controllers.

**Important Concepts**

- Memory-Mapped Weight Streaming (mmap): Maps quantized model files directly into virtual address space to cut startup overhead.
- 4-Bit Integer SIMD Vectorization: Exploits quad-core ARM Cortex-A72 vector registers for packed dot-product execution.
- Sub-5W Thermal Stability: Balances thread affinity and memory bandwidth to avoid SBC throttling.

**Why Read & Learn**

- Bridges research models and practical embedded engineering on ultra-affordable $35 commodity boards.
- Offers concrete systems patterns (mmap + ARM SIMD) for offline kiosks, home hubs, and educational robots.

**Architecture Flow**

```text
[Quantized 1.1B Weights on Flash/SD]
           │
           ▼ (mmap Zero-Copy Map)
[ARM Cortex-A72 4-Bit SIMD Vectorize]
           │
           ▼
[Sustainable 18 tok/s at <5W Power]
```

:::

