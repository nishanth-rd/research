# Edge & Micro-Inference — Spotlight Concepts

<Badge type="info" text="High-Demand Systems, Quantization & Silicon Skills (2026+)" />

Master the highest-leverage Edge Computing & Micro-Inference mechanics—from sub-byte quantization and KV-cache eviction to bare-metal TinyML and NPU compilation.

## 1. Low-Bit, Ternary & Sub-1-Bit Quantization Mastery

- 1.58-Bit Ternary Logic (BitNet b1.58): Constraining weights to {-1, 0, +1} replaces floating-point multiplications with integer additions and implicit sparsity, cutting energy and memory traffic dramatically.
- Sub-1-Bit Low-Rank Binary Factorization (NanoQuant): Decomposing weight matrices into low-rank binary factors solved via ADMM pushes 70B models under 6 GB without retraining.
- Activation-Aware & Second-Order PTQ (AWQ, GPTQ, SpQR): Protecting the ~1% outlier weights or compensating rounding errors with Hessian information preserves perplexity at 3-bit and 4-bit precision.
- Activation-to-Weight Smoothing (SmoothQuant & QServe): Scaling down spiky activation outliers into static weights unlocks fast integer W8A8 and W4A8 tensor execution with progressive register dequantization.
- Low-Bit QAT & Bit-Packed Kernels (EfficientQAT & BitBLAS): Stabilized straight-through estimators recover 2-bit accuracy, while conflict-free bit-unpacking SIMD kernels turn compressed weights into real wall-clock speedups.

## 2. Memory Hierarchy, Flash Streaming & KV-Cache Engineering

- Observation-Window KV Eviction (SnapKV): Clustering attention scores from a small trailing prompt window lets models discard redundant historical KV pairs before decoding starts.
- Hierarchical SRAM–Flash KV Streaming (EdgeKV): Keeping recent active tokens in fast on-chip memory while streaming compressed long-term context to flash enables 32K-token mobile PDF workflows.
- Sparsity-Aware Flash Weight Streaming (LLM in a Flash): Windowing neuron caches and bundling row-column weights cut random flash reads so models 2x larger than DRAM run smoothly.
- Look-Ahead Expert Paging (EdgeMoE): Keeping shared attention layers in RAM and prefetching routed MoE experts from flash hides storage stalls on sparse mobile models.
- Unified Paging for Multi-Adapter Serving (S-LoRA): Managing dynamically sized LoRA adapters in non-fragmented memory pages lets one base model serve thousands of personalized edge personas.

## 3. Hardware-Aware Compact Models & Parallel Decoding

- Deep-and-Thin Topology & Weight Sharing (MobileLLM / v2): Tall, narrow layer stacks with shared embeddings and 4-bit GQA maximize reasoning per byte fetched from smartphone DRAM.
- Latency-Guided CPU Search & Attention Skipping (MobileLLM-Flash): Co-designing model depth with ExecuTorch/XNNPACK latency profiling accelerates prefill and decode without fragile custom NPU kernels.
- Multi-Draft Speculative Verification (Speculative Streaming): Using a ~100M draft head to propose tree-structured token candidates lets the main model verify 3–5 tokens in one memory-bound pass.
- Draft-Free Jacobi Lookahead Decoding: Generating and verifying n-gram branches inside modified attention masks yields 1.5x–2.3x speedups with zero extra draft-model RAM.
- Dense Structured Pruning & Whitened SVD (SliceGPT & SVD-LLM): Exploiting orthogonal invariance or activation-whitened singular value decomposition shrinks dense matrix dimensions directly on commodity hardware.

## 4. Silicon Micro-Architecture, NPUs & Unified Memory

- Systolic Array Dataflows (Weight vs. Output Stationary): Passing partial sums directly between neighboring MAC units minimizes expensive SRAM reads, reaching 4+ TOPS/Watt on edge accelerators.
- Tile-Based NPU IR & Micro-Op Lowering (ANE / Hexagon / XDNA2): Structuring convolutions and attention heads to fit on-chip tile buffers avoids slow DRAM spills and thermal throttling.
- Zero-Copy Unified Memory Frameworks (MLX): Eliminating CPU–GPU memory copies via shared physical address spaces and lazy Metal computation graphs unlocks 70B local laptop execution.
- Non-Volatile Zero-Standby Retention (DeepFreeze / MRAM): Persisting neural states in magnetic RAM lets edge sensors power down completely between triggers for multi-year battery life.
- Realistic NPU Benchmarking Beyond Peak TOPS: Evaluating operator fallback rates, SDK compiler maturity, and sustained watt-efficiency matters far more than theoretical datasheet TOPS.

## 5. Portable Runtimes, Bare-Metal TinyML & Edge Compilers

- Pure C/C++ Portable Execution (llama.cpp & GGUF): Mastering k-quants, memory-mapped weights (mmap), and ARM NEON / AVX vector intrinsics powers local AI from Raspberry Pis to workstations.
- Universal Browser & Mobile Shader Compilation (MLC-LLM / TVM): Lowering tensor graphs into WebGPU, Vulkan, and Metal shaders brings zero-server AI directly into web browsers.
- Patch-Based Bare-Metal Microcontrollers (MCUNetV2 / TinyEngine): Scheduling convolution patches across sub-256KB SRAM arenas eliminates peak activation memory spikes on $2 IoT chips.
- Zero-OS Static C Code Generation (microTVM & EdgeML): Pre-allocating all tensor buffers at compile time—or using 2KB Bonsai trees and ProtoNN—enables sub-milliwatt microcontroller intelligence.
- 4-Block Sparse CPU Kernels (DeepSparse): Skipping zero weights and activations inside L1/L2 CPU caches achieves GPU-class throughput on ordinary enterprise CPUs.

## 6. Embodied Robotics, Audio & On-Device Multi-Agent Systems

- Compact Vision-Language-Action Policies (TinyVLA & OpenVLA): Pairing fast multimodal encoders with diffusion action heads achieves real-time 7-DoF robotic manipulation on onboard edge compute.
- Cross-Embodiment Generalist Policies (Octo): Conditional diffusion action heads trained across varied robot morphologies generalize zero-shot to new lab hardware setups.
- Decoder-Distilled Offline Speech AI (Distil-Whisper): Freezing robust acoustic encoders while distilling decoder layers cuts latency 6x for offline voice assistants and hearing aids.
- Visual-Grounded Multi-Agent OS Control (Mobile-Agent-v2): Coordinating planning, visual grounding, and reflection agents directly over UI screenshots automates multi-app mobile workflows.
- Hybrid Convolution–Transformer Mobile Vision (MobileViT & EdgeViT): Combining local depthwise convolutions with sparse global self-attention achieves 30 FPS mobile scene understanding within tight battery limits.

