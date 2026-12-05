# Edge & Micro-Inference (2024) — Q1 (b)

<Badge type="tip" text="1 entries" />

## Gemma 7B on the Edge: Performance Benchmarks Across Heterogeneous Mobile Runtimes

<Badge type="tip" text="2024" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="industry dev attention" />

**Authors:** Edge AI Benchmarking Consortium  
**Tags:** `Gemma` `Mobile GPU` `NPU` `Benchmarking`  
**Link:** [https://arxiv.org/abs/2403.08295](https://arxiv.org/abs/2403.08295)

Comparative latency and thermal throttling benchmarks for Gemma 7B across Qualcomm, Apple, and MediaTek mobile chips.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Put Google's Gemma 7B model onto flagship smartphones to test which mobile processors handle AI best without overheating.
- Core Novelty & Architecture: Systematic evaluation of quantized weight formats across Qualcomm Hexagon NPU, Apple ANE, and MediaTek APU runtimes.
- Empirical Results & Impact: Provided developers with exact thermal and battery throttling profiles for deploying 7B models in commercial consumer apps.

**Core Objective**

- Evaluate real-world latency, throughput, and thermal throttling of 7B-class models across flagship smartphone processors.
- Compare heterogeneous mobile accelerators including Qualcomm Hexagon NPU, Apple ANE, and MediaTek APU runtimes.

**Key Outcomes**

- Establishes concrete thermal and battery throttling profiles for running quantized 7B models on consumer smartphones.
- Provides actionable cross-vendor runtime guidance for developers shipping commercial mobile AI applications.

**Future Scope**

- Extending multi-chip thermal profiling to sustained multi-turn long-context sessions and multimodal vision prompts.
- Automating runtime fallback switching between NPU, mobile GPU, and CPU as SoC skin temperature rises.

**Important Concepts**

- Heterogeneous NPU Benchmarking: Contrasts execution across distinct mobile silicon delegates and quantization formats.
- Sustained Thermal Throttling Curves: Tracks token/sec decay over continuous generation rather than single-burst peak speeds.
- Battery-Per-Token Profiling: Measures energy efficiency alongside raw latency for production mobile UX.

**Why Read & Learn**

- Highlights why sustained thermal behavior matters more than short benchmark bursts in real smartphone apps.
- Helps mobile engineers pick realistic parameter budgets and target runtimes across Android and iOS ecosystems.

**Architecture Flow**

```text
[Quantized Gemma 7B Model]
           │
           ├──► [Qualcomm Hexagon NPU]
           ├──► [Apple Neural Engine]
           └──► [MediaTek APU Runtime]
           │
           ▼
[Sustained Latency & Thermal Profiles]
```

:::

