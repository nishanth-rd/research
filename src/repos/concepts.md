# Open-Source Repos & ML Tools — Spotlight Concepts

<Badge type="info" text="High-Attention Systems & Engineering Concepts (2026+)" />

Master the core architectural primitives—from PagedAttention, RadixAttention, and Triton tiling to HybridFlow RL, HNSW quantization, and GPU sim-to-real physics—driving modern open-source ML.

## 1. Inference Memory Virtualization & Kernel Compilation

- PagedAttention & Virtualized KV-Cache Blocks: Learn how treating GPU key-value memory like OS virtual memory pages eliminates internal fragmentation and enables zero-copy beam/prefix sharing in engines like vLLM.
- RadixAttention Prefix Trees & Constrained FSM Decoding: Study how radix-tree KV caches reuse multi-turn agent histories and system prompts while finite-state-machine token masking enforces valid JSON schemas with near-zero overhead in SGLang.
- Continuous Iteration-Level & In-Flight Batching: Understand why scheduling requests at every decode step rather than waiting for full sequence completion maximizes GPU tensor-core occupancy under skewed output lengths.
- GGUF Mixed-Bit Quantization & Unified-Memory Execution: Inspect how block-wise quantization formats (Q4_K_M, IQ2) and unified-memory lazy evaluation graphs in llama.cpp and MLX run frontier weights on consumer laptops.
- Disaggregated Prefill-Decode & Speculative Decoding: Explore splitting compute-heavy prefill from bandwidth-bound decode nodes and drafting candidate tokens in parallel to slash tail latency.

## 2. Hardware-Aware Kernels, Autodiff & Compiler Stacks

- IO-Aware Online Softmax Tiling (FlashAttention): Trace how computing exact attention in SRAM tiles via online softmax rescaling avoids materializing the quadratic N×N attention matrix in slow GPU HBM.
- Block-Level GPU DSLs & MLIR Lowering (Triton): Practice writing blocked Python kernels where the compiler automatically synthesizes shared-memory layouts, pointer coalescing, and PTX/GCN machine code.
- Graph Capture (torch.compile) vs. Functional XLA SPMD: Compare PyTorch Dynamo/Inductor FX graph fusion against JAX's composable grad/jit/vmap/shard_map transformations for multi-chip SPMD parallelism.
- ZeRO-1/2/3, FSDP2 & Heterogeneous NVMe Offloading: Master how sharding optimizer states, gradients, and weights across ranks—and staging inactive partitions to CPU/NVMe—scales training beyond device VRAM.
- Fused Backward Passes & 4-Bit NF4 Double Quantization: Study how Unsloth and bitsandbytes combine analytical manual gradients, NormalFloat quantiles, and paged 8-bit AdamW states for low-VRAM tuning.

## 3. Post-Training RL, Reasoning Rollouts & Alignment Systems

- HybridFlow Actor-Rollout Resharding (verl): Learn how 3D-HybridEngine dynamically re-partitions model weights between FSDP/Megatron training layouts and vLLM/SGLang rollout layouts without cluster idle bubbles.
- Disaggregated Ray + DeepSpeed RLHF Placement (OpenRLHF): Examine how placing actor, critic, reference, and reward models on dedicated GPU pools via Ray orchestrates stable 70B+ alignment runs.
- Group Relative Policy Optimization (GRPO) & Rule Verifiers: Understand how sampling grouped reasoning rollouts and normalizing rewards within each group removes the costly learned critic network in math and code RL.
- Parameter-Efficient Adapters (LoRA/QLoRA/DoRA) in RL Loops: Learn how low-rank weight updates and hot-swappable adapters let teams iterate rapidly on alignment objectives with minimal checkpoint storage.
- Reproducible Zero-Shot & Few-Shot Eval Harnesses: Inspect how standardized prompt templates, log-likelihood scoring, and vLLM/HF backends in lm-evaluation-harness prevent subtle benchmark regressions.

## 4. Multimodal Data Engines, Vector Indexing & Layout RAG

- HNSW Graph Navigation & Scalar/Binary Quantization: Understand hierarchical navigable small-world graphs, payload-filtered traversal, and 32x binary compression in Qdrant and Milvus.
- Late-Interaction (ColBERT) & Hybrid Sparse-Dense Fusion: Learn why combining multi-vector token matching with BM25 lexical signals dramatically outperforms single-vector cosine similarity on technical queries.
- Columnar Multimodal Formats (Lance vs. Arrow Memory Mapping): Explore why zero-copy Arrow tables and Lance's random-access block layout beat traditional Parquet for image, video, and embedding workloads.
- ACID Transactional SQL + Vector Joins (pgvector): See how storing HNSW/IVFFlat vector indexes inside PostgreSQL enables strict permissions, relational joins, and transactional consistency without sync lag.
- Vision-Guided Document Layout & Table Extraction (Docling): Study how layout detection and TableFormer models convert multi-column PDFs, formulas, and scanned pages into clean structured Markdown/JSON.

## 5. Stateful Agent Graphs, Gateways & Terminal Coding Tools

- Cyclic State Machines & Durable Checkpointing (LangGraph): Learn how modeling agents as typed state reducers with persistent thread checkpoints enables time-travel debugging and human approval gates.
- Tree-Sitter AST Repo Maps & Graph-Ranked Context (Aider): Inspect how parsing repository symbols with tree-sitter and ranking call-graph centrality fits large codebases cleanly into finite context windows.
- Unified Provider Proxies, Fallbacks & Spend Guardrails (LiteLLM): Study how virtual keys, rate-limit cooldowns, and provider-agnostic OpenAI schemas eliminate single-vendor lock-in in production.
- Event-Driven Retrieval Workflows & Structured Extraction (LlamaIndex): Explore decoupled ingestion pipelines, query routers, and schema-validated extraction agents over heterogeneous enterprise stores.
- OpenTelemetry Agent Tracing & Git-Native Data Lineage (MLflow/W&B/DVC): Master instrumenting multi-step LLM spans, GPU telemetry, and content-addressed dataset hashes for full reproducibility.

## 6. GPU-Accelerated Robotics Physics & Sim-to-Real Engineering

- Generalized-Coordinate Contact Dynamics & MJX Vectorization (MuJoCo): Understand how minimal-coordinate physics solvers avoid joint drift and compile via JAX/Warp for thousands of parallel rollouts.
- GPU-Parallel Environment Stepping & Domain Randomization (Isaac Lab): Learn how tiled camera rendering and randomized friction, mass, and lighting transfer RL locomotion policies from GPU simulation to real robots.
- Unified Multi-Physics & Differentiable Simulation (Genesis): Explore coupling rigid bodies, Material Point Method (MPM) soft bodies, and SPH fluids in pure Python for deformable manipulation.
- Real-Time Edge Vision Lowering (Ultralytics ONNX/TensorRT/NPU): Practice exporting object detection, tracking, and pose models into INT8/FP16 engine graphs running at high frame rates on embedded hardware.
- Closed-Loop Teleoperation & Sim-to-Real Data Flywheels: Study how combining human teleoperation demos, synthetic physics rollouts, and policy distillation accelerates embodied robot deployment.

