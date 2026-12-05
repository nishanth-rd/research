# Edge & Micro-Inference (2026) — General

<Badge type="tip" text="2 entries" />

## Unlocking the Apple Neural Engine: Reverse-Engineered Micro-Ops for 38 TOPS Edge Models

<Badge type="tip" text="2026" /> <Badge type="info" text="top researchers" />

**Authors:** Edge Acceleration & Reverse Engineering Working Group  
**Tags:** `Apple Silicon` `ANE M4` `Micro-Ops` `Zero-Latency`  
**Link:** [https://github.com/hollance/neural-engine](https://github.com/hollance/neural-engine)

Compiles LLMs directly into native Apple Neural Engine micro-operations, bypassing GPU power penalties.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Apple laptops and phones contain a dedicated Neural Engine that uses almost zero battery. This work compiles AI models directly onto that hidden chip.
- Core Novelty & Architecture: Directly targets the ANE tile-based compiler intermediate representation, structuring convolution and attention layers to fit within ANE on-chip cache.
- Empirical Results & Impact: Delivers 35 tokens/sec for 7B models on mobile silicon while keeping device chassis temperature completely cold.

**Core Objective**

- Bypass power-hungry mobile GPUs by compiling large language models directly onto the Apple Neural Engine (ANE).
- Reverse-engineer and target ANE tile-based intermediate representations for low-latency, thermally cool execution.

**Key Outcomes**

- Delivers 35 tokens/sec inference for 7B-class models on mobile Apple Silicon.
- Maintains near-zero chassis heating and minimal battery drain compared to GPU-bound execution paths.

**Future Scope**

- Automating ANE micro-op lowering inside open-source compilers for arbitrary transformer and SSM topologies.
- Combining ANE prefill with unified-memory GPU decoding for hybrid heterogeneous Apple Silicon scheduling.

**Important Concepts**

- ANE Micro-Op IR: Targets low-level neural engine tile primitives rather than high-level opaque framework fallbacks.
- On-Chip Cache Tiling: Reshapes convolution and attention tensors to remain resident inside fast ANE SRAM buffers.
- Channel-Last Conv Refactoring: Expresses linear/attention ops in shapes native to dedicated NPU hardware.

**Why Read & Learn**

- Reveals the gap between generic framework APIs and peak hardware performance on dedicated client NPUs.
- Essential reading for engineers optimizing tensor layouts and cache residency on mobile accelerators.

**Architecture Flow**

```text
[LLM Attention & Linear Layers]
           │
           ▼ (Tile Reshaping)
[ANE Micro-Op Compiler IR]
           │
           ▼
[On-Chip ANE SRAM Cache Tiling]
           │
           ▼
[38 TOPS Neural Engine Execution]
           │
           ▼
[35 tok/s Cool Mobile Output]
```

:::

## BitBLAS: High-Performance GPU/NPU Kernels for Mixed-Precision and Sub-Byte Quantization

<Badge type="tip" text="2026" /> <Badge type="info" text="industry dev attention" />

**Authors:** Microsoft Research AI Systems Group  
**Tags:** `BitBLAS` `Sub-Byte` `Mixed-Precision` `Kernel Compilation`  
**Link:** [https://github.com/microsoft/BitBLAS](https://github.com/microsoft/BitBLAS)

Compiles custom CUDA, Metal, and NPU matrix kernels for 1-bit, 2-bit, and ternary matrix operations.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Standard software libraries don't know how to run 1-bit or 2-bit numbers efficiently. BitBLAS generates custom math kernels that unlock real hardware speedups.
- Core Novelty & Architecture: Hardware-aware layout transformations that unpack sub-byte integers directly into SIMD execution pipelines with zero register bank conflicts.
- Empirical Results & Impact: Delivers up to 4.5x speedups over FP16 matrix multiplication across Nvidia, Apple Silicon, and Qualcomm mobile chips.

**Core Objective**

- Unlock real hardware speedups for 1-bit, 2-bit, and ternary weights that standard FP16/INT8 math libraries handle poorly.
- Generate high-performance mixed-precision matrix kernels across CUDA, Metal, and mobile NPU targets.

**Key Outcomes**

- Delivers up to 4.5x speedups over FP16 matrix multiplication across desktop GPUs, Apple Silicon, and mobile chips.
- Eliminates register bank conflicts during sub-byte weight unpacking inside SIMD execution pipelines.

**Future Scope**

- Extending kernel compilation templates to emerging sub-1-bit factorized and FP4/MXFP formats.
- Integrating automated layout-tuning passes directly into ahead-of-time edge graph compilers.

**Important Concepts**

- Hardware-Aware Layout Transformation: Permutes bit-packed weights offline to match exact SIMD warp/vector register widths.
- Conflict-Free Register Unpacking: Uses fast bitwise shifts and masks in registers without shared-memory bank stalls.
- Mixed-Precision GEMM/GEMV Templates: Couples sub-byte weight storage with FP16 or INT8 activation accumulators.

**Why Read & Learn**

- Bridges the critical gap between quantization papers (bit reduction) and actual wall-clock hardware acceleration.
- Teaches low-level kernel layout engineering essential for systems ML practitioners.

**Architecture Flow**

```text
[Sub-Byte Weights (1/2/1.58-Bit)]
           │
           ▼ (Offline Layout Transform)
[Conflict-Free Bit-Packed Storage]
           │
           ▼
[In-Register Bitwise SIMD Unpack]
           │
           ▼
[CUDA / Metal / NPU MatMul (4.5x FP16)]
```

:::

