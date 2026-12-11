# High-Demand Skills & Careers — tech-ai-infra

`5 entries`

## GPU Systems Programming, CUDA, Triton & Compiler Kernels (MLIR)

`tech-ai-infra` `high investment` `research critical`

**Tags:** `CUDA` `Triton` `MLIR` `Operator Fusion`

Writing memory-coalesced, SRAM-tiled GPU kernels and compiler passes that eliminate HBM bottlenecks in attention, GEMM, and quantized inference.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Low-Level Accelerator Programming: Mastering GPU thread/warp/block execution, shared memory (SRAM) tiling, tensor-core MMA instructions, and asynchronous TMA/copy pipelines.
- Domain-Specific Compilers: Using OpenAI Triton, PyTorch Inductor, and MLIR/LLVM dialects to auto-generate fused kernels across NVIDIA, AMD ROCm, and custom NPUs.

**Why**

- Extreme Talent Scarcity: Hyperscalers, AI labs, and semiconductor companies compete intensely for engineers who can squeeze 2–5x higher utilization out of million-dollar GPU clusters.
- Foundation of Every Speedup: Innovations like FlashAttention, FP8 GEMMs, and 4-bit dequant-matmul fusion exist only because of custom kernel engineering.

**How**

- Roofline Profiling: Inspect kernels in Nsight Compute to identify HBM bandwidth stalls, bank conflicts, and register spills.
- Kernel Fusion: Fuse elementwise activation, normalization, and quantization steps into single SRAM-resident passes.

**Workflow**

```text
[PyTorch / JAX Operator Graph]
           │
           ▼
[Roofline Profile: FLOPs vs HBM Bytes]
           │
           ▼
[SRAM Tiling & Operator Fusion (Triton/CUDA)]
           │
           ▼
[Tensor Core MMA + Async Memory Overlap]
           │
           ▼
[Verified Numerics + Benchmarked Throughput]
```

**Q&A**

- **Q: Why did FlashAttention deliver huge speedups without changing mathematical outputs?**  
  A: By tiling Q, K, V blocks into fast on-chip SRAM and computing online softmax, it avoids writing the quadratic N x N attention matrix to slow HBM memory.
- **Q: When should you write Triton versus raw CUDA/CUTLASS?**  
  A: Triton excels for rapid block-level fused kernels (norms, custom attention variants, dequantization), whereas raw CUDA/CUTLASS/PTX is used when squeezing peak hardware warp-specialization and async TMA schedules.
- **Q: What causes shared memory bank conflicts?**  
  A: Multiple threads within a warp accessing different addresses that map to the same SRAM memory bank simultaneously, serializing memory reads unless padded or swizzled.

**Learning Roadmap**

1. Stage 1: Learn C/C++ memory layout, GPU SIMT architecture, warps, and coalesced global memory access.
2. Stage 2: Write matrix multiply, softmax, and fused LayerNorm kernels in Triton and benchmark against PyTorch eager.
3. Stage 3: Profile kernels with NVIDIA Nsight Compute and study FlashAttention / CUTLASS tiling patterns.

**Resources**

- [Triton Language Tutorials](https://triton-lang.org/main/getting-started/tutorials/index.html)
- [NVIDIA CUDA C++ Programming Guide](https://docs.nvidia.com/cuda/cuda-c-programming-guide/)
- [PyTorch torch.compile & Inductor Docs](https://pytorch.org/docs/stable/torch.compiler.html)

**Credible Sources**

- [IEEE Computer Society — HPC & Architecture](https://www.computer.org/)
- [GitHub Octoverse — AI & Systems Ecosystems](https://octoverse.github.com/)

</details>

## Distributed Training & High-Throughput LLM Serving Systems

`tech-ai-infra` `high investment` `corporate core`

**Tags:** `FSDP2` `Tensor Parallel` `PagedAttention` `NCCL/RDMA`

Scaling models across hundreds of GPUs via 4D parallelism (DP/TP/PP/EP) and serving millions of tokens/sec using continuous batching and disaggregated prefill-decode.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Multi-Node Parallelism: Coordinating Data Parallel (FSDP2/ZeRO), Tensor Parallel, Pipeline Parallel (DualPipe/1F1B), Context Parallel, and Expert Parallelism (MoE all-to-all) over NVLink and InfiniBand/RoCE.
- Production Inference Engines: Architecting continuous batching, PagedAttention KV-cache management, speculative decoding, and prefill/decode disaggregation.

**Why**

- Core Infrastructure Multiplier: A 20% improvement in MFU (Model FLOPs Utilization) or serving throughput saves millions of dollars in cluster CapEx.
- Every AI Lab & Cloud Provider Needs It: Systems reliability during multi-week training runs and low-latency global serving is a top hiring filter.

**How**

- Overlap Compute & Communication: Hide all-reduce, reduce-scatter, and all-to-all collective latency behind backward or pipeline microbatch compute.
- Elastic Fault Recovery: Automate NCCL hang detection, node replacement, and asynchronous checkpointing.

**Workflow**

```text
[Model Weights + Dataset Shards]
           │
           ▼
[4D Parallel Topology: TP + PP + EP + FSDP2]
           │ (NVLink intra-node / RDMA inter-node)
           ▼
[Overlapped All-Gather / All-to-All Collectives]
           │
           ▼
[Serving Cluster: Prefill Pool -> KV Transfer -> Decode Pool]
           │
           ▼
[Continuous Batching + Speculative Decode]
```

**Q&A**

- **Q: Why should Tensor Parallelism stay inside a single NVLink node while Pipeline/Data Parallelism spans nodes?**  
  A: Tensor Parallelism performs blocking all-reduce collectives on every layer (twice per transformer block), requiring ultra-high NVLink bandwidth; Pipeline and Data Parallelism communicate far less frequently.
- **Q: Why do production serving clusters disaggregate prefill and decode nodes?**  
  A: Prefill is compute-bound (processing large prompt batches) while decode is memory-bandwidth-bound; mixing them causes long prefill batches to stall interactive decode token latency.
- **Q: How does PagedAttention prevent GPU OOMs during serving?**  
  A: It partitions each sequence's KV cache into non-contiguous fixed-size memory blocks mapped by a page table, eliminating external and internal fragmentation.

**Learning Roadmap**

1. Stage 1: Master PyTorch DDP, gradient accumulation, mixed-precision BF16/FP8, and NCCL collectives.
2. Stage 2: Train multi-GPU models with FSDP2 and profile communication bubbles in PyTorch Profiler.
3. Stage 3: Deploy and benchmark vLLM or SGLang under realistic concurrent workloads (TTFT, TPOT, throughput).

**Resources**

- [PyTorch Distributed (FSDP2) Docs](https://pytorch.org/docs/stable/distributed.html)
- [vLLM Engine Documentation](https://docs.vllm.ai/en/latest/)
- [Stanford CS336 Language Modeling from Scratch](https://stanford-cs336.github.io/spring2025/)

**Credible Sources**

- [ACM Systems & MLSys Proceedings](https://dl.acm.org/)
- [Linux Foundation — PyTorch & CNCF](https://www.cncf.io/)

</details>

## Edge AI, Sub-Byte Quantization & Embedded NPU Deployment

`tech-ai-infra` `high investment` `interdisciplinary bridge`

**Tags:** `EdgeAI` `Quantization` `ExecuTorch` `TinyML`

Compressing neural networks into INT4/INT2/ternary representations and compiling deterministic runtimes onto mobile NPUs, automotive SoCs, and milliwatt microcontrollers.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Model Compression & Calibration: Applying Post-Training Quantization (AWQ, GPTQ, SmoothQuant), Quantization-Aware Training (BitNet b1.58), pruning, and distillation.
- Embedded Runtime Compilation: Deploying via ExecuTorch, llama.cpp, LiteRT, ONNX Runtime, and TVM with zero dynamic heap allocation on MCUs.

**Why**

- Privacy, Offline & Unit Cost Imperative: Billions of smartphones, vehicles, wearables, and industrial sensors require zero-cloud-latency inference under strict thermal and battery caps.
- Major OEM & Silicon Hiring: Consumer hardware, robotics, and silicon vendors actively recruit engineers fluent across both PyTorch models and embedded C++/NPU delegates.

**How**

- Outlier Mitigation: Smooth activation spikes into weights (SmoothQuant) or keep salient weights in higher precision (AWQ) before INT4 packing.
- Static Memory Planning: Pre-allocate arena buffers for activations and quantized KV caches to guarantee real-time determinism.

**Workflow**

```text
[BF16 Trained Model]
           │
           ▼
[Calibration / QAT + Outlier Smoothing]
           │
           ▼
[INT4 / Sub-Byte Packing + KV Compression]
           │
           ▼
[Graph Lowering (ExecuTorch / ONNX / TVM)]
           │
           ▼
[Target Delegate: Mobile NPU / MCU / WebGPU]
```

**Q&A**

- **Q: Why do LLM activations suffer more from quantization error than weights?**  
  A: Large models exhibit systematic extreme-magnitude outlier channels in activations; naive per-tensor scaling crushes normal channels into zero unless smoothed or handled per-channel/group.
- **Q: Why does weight quantization speed up autoregressive LLM decode on edge devices?**  
  A: Decode of batch-size 1 is strictly memory-bandwidth bound; shrinking weights from 16 bits to 4 bits cuts DRAM bytes read per token by ~4x.
- **Q: What constraints apply to Cortex-M microcontroller TinyML vs. mobile NPUs?**  
  A: MCUs lack virtual memory and often have &lt;512KB SRAM, requiring static arena allocation, integer-only arithmetic, and no runtime dynamic shapes.

**Learning Roadmap**

1. Stage 1: Understand IEEE-754/BF16/FP8/INT8/INT4 number formats and symmetric vs. asymmetric affine quantization.
2. Stage 2: Quantize and benchmark an open model locally using llama.cpp / GGUF or ExecuTorch.
3. Stage 3: Profile latency, peak RAM, and accuracy perplexity drop on a real edge CPU, GPU, or mobile NPU.

**Resources**

- [PyTorch ExecuTorch Documentation](https://pytorch.org/executorch/stable/index.html)
- [ONNX Runtime Quantization Guide](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html)
- [MLCommons Tiny Benchmark](https://mlcommons.org/benchmarks/inference-tiny/)

**Credible Sources**

- [MLCommons — Tiny & Mobile Benchmarks](https://mlcommons.org/benchmarks/inference-tiny/)
- [IEEE Micro / Embedded Systems](https://www.computer.org/)

</details>

## High-Performance Systems Languages (Rust & Modern C++) for AI Runtimes

`tech-ai-infra` `high investment` `startup velocity`

**Tags:** `Rust` `C++20` `SIMD` `Zero-Copy IPC`

Building memory-safe tokenizers, vector search engines, local inference runtimes, and Python-native extensions (PyO3/nanobind) without GC pauses or GIL bottlenecks.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Runtime & Engine Engineering: Powering the high-throughput backbone beneath Python ML APIs—tokenizers, data loaders, vector HNSW indexes, and sandboxed agent executors.
- SIMD & Lock-Free Concurrency: Exploiting AVX-512/NEON vector intrinsics, memory-mapped weights (mmap), and lock-free ring buffers.

**Why**

- Python Is the Control Plane, Rust/C++ Is the Data Plane: Major ML ecosystems (Candle, Qdrant, LanceDB, llama.cpp, Polars, Ruff, Hugging Face Tokenizers) are built in Rust or C++.
- Memory Safety & Latency Predictability: Infrastructure startups favor Rust to eliminate use-after-free vulnerabilities and GC latency spikes.

**How**

- FFI Bindings: Write hot inner loops in Rust (PyO3) or C++ (pybind11/nanobind) while exposing clean Pythonic APIs.
- Memory-Mapped Loading: Use mmap so multi-gigabyte model weights or vector indexes load instantaneously with OS page-cache sharing.

**Workflow**

```text
[Python User / Agent API]
           │
           ▼
[Zero-Copy FFI Boundary (PyO3 / nanobind)]
           │
           ▼
[Rust / C++ Core: Lock-Free Pool + SIMD]
           │
           ▼
[mmap Weight / Vector Index Pages]
```

**Q&A**

- **Q: Why are modern vector databases and tokenizers increasingly written in Rust?**  
  A: Rust delivers C/C++-class predictable memory layout and SIMD performance without garbage-collection pauses while enforcing compile-time memory and thread safety.
- **Q: How does mmap benefit local ML inference engines?**  
  A: It maps model weight files directly into virtual address space, letting the OS demand-page tensors lazily and share read-only pages across processes.
- **Q: How do you avoid FFI overhead when calling Rust/C++ from Python?**  
  A: Batch operations across the boundary and pass contiguous memory views (Arrow buffers or NumPy/PyTorch buffer pointers) instead of per-element Python object loops.

**Learning Roadmap**

1. Stage 1: Master ownership, lifetimes, traits, and concurrency in The Rust Programming Language book (or modern C++ RAII/move semantics).
2. Stage 2: Build a SIMD-accelerated vector similarity or tokenizer extension exposed to Python via PyO3.
3. Stage 3: Profile cache misses and thread contention with perf / flamegraphs.

**Resources**

- [The Rust Programming Language Official Book](https://doc.rust-lang.org/book/)
- [PyO3 Rust-Python Bindings Docs](https://pyo3.rs/)
- [Stack Overflow Developer Survey](https://survey.stackoverflow.co/)

**Credible Sources**

- [Stack Overflow Developer Survey](https://survey.stackoverflow.co/)
- [GitHub Octoverse](https://octoverse.github.com/)

</details>

---

## Cloud-Native GPU Scheduling, Kubernetes & Multi-Tenant Compute Infra

`tech-ai-infra` `corporate core` `high investment`

**Tags:** `Kubernetes` `Kueue` `MIG/RDMA` `Cluster Autoscaling`

Orchestrating multi-tenant GPU clusters with topology-aware gang scheduling, fractional GPU sharing, health checks, and elastic spot recovery.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- AI Cluster Orchestration: Managing thousands of heterogeneous accelerators using Kubernetes, Kueue, Ray, Slurm bridges, and Dynamic Resource Allocation (DRA).
- Topology-Aware Placement: Scheduling distributed jobs onto single NVLink domains or adjacent InfiniBand leaf switches to prevent cross-rack bottlenecks.

**Why**

- Idle GPUs Burn Capital: Enterprise and neocloud operators invest heavily in infra engineers who raise fleet utilization from ~30% to >70% safely.
- Multi-Team Fairness: Research and product teams share expensive GPU pools needing quotas, preemption, and instant fault eviction.

**How**

- Gang Scheduling: Ensure all N workers of a distributed training job start atomically rather than deadlocking partially allocated nodes.
- Automated Node Health Probing: Run GPU DCGM/NCCL diagnostics before admitting nodes to production pools.

**Workflow**

```text
[Training / Serving Job Manifest]
           │
           ▼
[Queue & Quota Controller (Kueue)]
           │
           ▼
[Topology-Aware Gang Scheduler]
           │ (NVLink / RDMA locality)
           ▼
[DCGM Health Check -> Pod Dispatch]
           │
           ▼
[Elastic Autoscaler + Fault Eviction]
```

**Q&A**

- **Q: Why is standard Kubernetes Pod scheduling bad for distributed ML training?**  
  A: Default schedulers place pods one-by-one without gang semantics or NVLink/InfiniBand rack-topology awareness, causing deadlocks or severe inter-node communication slowdowns.
- **Q: When is NVIDIA MIG preferred over time-slicing for GPUs?**  
  A: MIG provides hardware-level memory and fault isolation between tenants—essential for multi-tenant production serving—whereas time-slicing shares memory without hard QoS.
- **Q: How do you prevent bad GPUs from silently failing jobs?**  
  A: Deploy node-problem-detector and pre-flight DCGM/NCCL health checks that cordon degraded GPUs automatically.

**Learning Roadmap**

1. Stage 1: Learn Linux cgroups/namespaces, containers, and core Kubernetes scheduling primitives.
2. Stage 2: Practice batch job queuing with Kueue or Ray on a multi-worker local/cloud cluster.
3. Stage 3: Implement topology-aware placement, Prometheus DCGM metrics, and automated fault recovery.

**Resources**

- [CNCF Kubernetes Scheduling Docs](https://kubernetes.io/docs/concepts/scheduling-eviction/)
- [Kubernetes Kueue Batch System](https://kueue.sigs.k8s.io/docs/)
- [Ray Cluster Orchestration Docs](https://docs.ray.io/en/latest/)

**Credible Sources**

- [Cloud Native Computing Foundation (CNCF)](https://www.cncf.io/)
- [Linux Foundation Training & Research](https://www.linuxfoundation.org/research)

</details>
