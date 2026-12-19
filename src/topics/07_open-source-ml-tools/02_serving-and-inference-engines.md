# Serving & Inference Engines

Open-source runtimes, quantization loaders, and high-throughput LLM serving stacks for cloud and local hardware.

<div class="tile-grid">

<article class="tile">
  <h3>MCP Python SDK</h3>
  <div class="pills">
    <span class="pill">MCP</span>
    <span class="pill">Tool Calling</span>
    <span class="pill">FastMCP</span>
    <span class="pill">Protocol SDK</span>
  </div>
  <p>Official Python SDK for building Model Context Protocol (MCP) servers and clients with typed FastMCP tool schemas and multi-transport support. Standardizes how AI coding assistants and agents connect to external tools, databases, and prompts without writing custom JSON glue per model vendor. Provides FastMCP decorator-driven schema generation from Python type hints plus stdio, SSE, and Streamable HTTP transports.</p>
  <a class="tile-link" href="https://github.com/modelcontextprotocol/python-sdk">Read source →</a>
</article>

<article class="tile">
  <h3>AIBrix</h3>
  <div class="pills">
    <span class="pill">Inference Control Plane</span>
    <span class="pill">KV-Cache Routing</span>
    <span class="pill">Kubernetes</span>
    <span class="pill">Autoscaling</span>
  </div>
  <p>Cloud-native Kubernetes control plane and pluggable routing infrastructure for high-throughput, multi-LoRA, and KV-cache-aware vLLM serving. Standard Kubernetes load balancers route blindly and waste GPU KV caches; AIBrix routes LLM requests using live engine metrics and prefix locality. Implements distributed KV-cache sharing, LoRA-aware dynamic routing, heterogeneous GPU autoscaling, and unified inference gateway policies.</p>
  <a class="tile-link" href="https://github.com/vllm-project/aibrix">Read source →</a>
</article>

<article class="tile">
  <h3>smolagents</h3>
  <div class="pills">
    <span class="pill">Code Agents</span>
    <span class="pill">Minimalist</span>
    <span class="pill">Sandboxing</span>
    <span class="pill">Tool Use</span>
  </div>
  <p>Minimalist Python agent library (~1,000 lines of core logic) championing Code Agents that express multi-step tool actions directly in executable Python. Instead of forcing LLMs to emit fragile JSON tool-call blobs one step at a time, smolagents lets models write short Python snippets with loops, variables, and composition. Provides CodeAgent and ToolCallingAgent primitives, LiteLLM/Transformers/InferenceClient backends, and sandboxed execution (E2B, Docker, Pyodide).</p>
  <a class="tile-link" href="https://github.com/huggingface/smolagents">Read source →</a>
</article>

<article class="tile">
  <h3>OpenAI Agents SDK</h3>
  <div class="pills">
    <span class="pill">Multi-Agent</span>
    <span class="pill">Handoffs</span>
    <span class="pill">Guardrails</span>
    <span class="pill">Tracing</span>
  </div>
  <p>Lightweight, production-ready Python SDK for multi-agent workflows built around explicit agent handoffs, parallel guardrails, and built-in execution tracing. Evolves the experimental Swarm pattern into a minimal production framework with just four core concepts: Agents, Handoffs, Guardrails, and Tracing. Supports structured tool schemas from Python functions, parallel input/output safety guardrails, MCP server integration, and 100+ model backends via LiteLLM.</p>
  <a class="tile-link" href="https://github.com/openai/openai-agents-python">Read source →</a>
</article>

<article class="tile">
  <h3>NVIDIA Dynamo</h3>
  <div class="pills">
    <span class="pill">Disaggregated Serving</span>
    <span class="pill">KV-Cache Routing</span>
    <span class="pill">NIXL</span>
    <span class="pill">Datacenter Inference</span>
  </div>
  <p>Distributed datacenter inference serving framework orchestrating disaggregated prefill/decode pools across vLLM, SGLang, and TensorRT-LLM. Treats a cluster of GPUs as one coordinated inference factory—splitting compute-heavy prompt reading (prefill) from memory-heavy token generation (decode) across different GPU pools. Features the NIXL low-latency KV transfer library, KV-aware smart routing, dynamic GPU worker SLA planners, and multi-tier KV offloading.</p>
  <a class="tile-link" href="https://github.com/ai-dynamo/dynamo">Read source →</a>
</article>

<article class="tile">
  <h3>SGLang</h3>
  <div class="pills">
    <span class="pill">RadixAttention</span>
    <span class="pill">Structured Outputs</span>
    <span class="pill">LLM Serving</span>
    <span class="pill">Multi-Node</span>
  </div>
  <p>Ultra-fast serving runtime for LLMs and VLMs featuring RadixAttention prefix caching and zero-overhead constrained decoding. Accelerates multi-turn agents, system prompts, and JSON-constrained outputs by reusing shared KV-cache prefixes automatically across requests. Implements RadixAttention prefix trees, disaggregated prefill/decode, jump-forward constrained decoding, and DeepSeek MLA/FP8 kernel optimizations.</p>
  <a class="tile-link" href="https://github.com/sgl-project/sglang">Read source →</a>
</article>

<article class="tile">
  <h3>LangGraph</h3>
  <div class="pills">
    <span class="pill">Agent Orchestration</span>
    <span class="pill">State Graphs</span>
    <span class="pill">Checkpointing</span>
    <span class="pill">Human-in-Loop</span>
  </div>
  <p>Stateful cyclic graph runtime for building durable, resumable multi-agent workflows with human-in-the-loop checkpoints. Replaces brittle linear prompt chains with explicit state machines where AI agents can loop, branch, pause for approval, and recover from crashes. Supports durable execution checkpointing, streaming token/state updates, sub-graph composition, and multi-agent supervisor patterns.</p>
  <a class="tile-link" href="https://github.com/langchain-ai/langgraph">Read source →</a>
</article>

<article class="tile">
  <h3>verl (Volcano Engine Reinforcement Learning)</h3>
  <div class="pills">
    <span class="pill">GRPO/PPO</span>
    <span class="pill">Post-Training RL</span>
    <span class="pill">vLLM/FSDP</span>
    <span class="pill">HybridFlow</span>
  </div>
  <p>Production-grade open-source RL post-training library implementing HybridFlow across PyTorch FSDP, Megatron-LM, vLLM, and SGLang. Enables researchers and labs to run large-scale PPO, GRPO, and DAPO reasoning RL efficiently without custom cluster plumbing. Supports 3D-HybridEngine parameter resharding, multi-turn tool-use RL rollouts, and seamless integration with vLLM and SGLang.</p>
  <a class="tile-link" href="https://github.com/volcengine/verl">Read source →</a>
</article>

<article class="tile">
  <h3>OpenRLHF</h3>
  <div class="pills">
    <span class="pill">RLHF</span>
    <span class="pill">Ray</span>
    <span class="pill">DeepSpeed</span>
    <span class="pill">vLLM Rollouts</span>
  </div>
  <p>Scalable Ray + DeepSpeed + vLLM RLHF framework supporting PPO, REINFORCE++, DPO, and reward modeling across 70B+ models. Distributes actor, critic, reference, and reward models cleanly onto separate GPUs via Ray so 70B+ alignment runs smoothly. Integrates vLLM generation engines, ZeRO-3 memory sharding, FlashAttention, and async agentic RL training loops.</p>
  <a class="tile-link" href="https://github.com/OpenRLHF/OpenRLHF">Read source →</a>
</article>

<article class="tile">
  <h3>MLX</h3>
  <div class="pills">
    <span class="pill">Apple Silicon</span>
    <span class="pill">Unified Memory</span>
    <span class="pill">Local Training</span>
    <span class="pill">Array Framework</span>
  </div>
  <p>Array framework purpose-built for Apple Silicon unified memory, enabling fast local LLM inference and LoRA fine-tuning on Macs. Designed specifically for M-series unified memory so CPU and GPU share tensors without expensive data copies. Features lazy evaluation, dynamic graph construction, Python/C++/Swift APIs, and the mlx-lm ecosystem for quantized local models.</p>
  <a class="tile-link" href="https://github.com/ml-explore/mlx">Read source →</a>
</article>

<article class="tile">
  <h3>vLLM</h3>
  <div class="pills">
    <span class="pill">PagedAttention</span>
    <span class="pill">LLM Serving</span>
    <span class="pill">Continuous Batching</span>
    <span class="pill">OpenAI API</span>
  </div>
  <p>High-throughput, memory-efficient LLM serving engine powered by PagedAttention, continuous batching, and OpenAI-compatible APIs. vLLM lets teams serve open-weight LLMs to thousands of concurrent users by eliminating wasted GPU KV-cache memory. Supports PagedAttention, speculative decoding, FP8/AWQ/GPTQ quantization, tensor/pipeline parallelism, and multimodal model serving.</p>
  <a class="tile-link" href="https://github.com/vllm-project/vllm">Read source →</a>
</article>

<article class="tile">
  <h3>llama.cpp</h3>
  <div class="pills">
    <span class="pill">GGUF</span>
    <span class="pill">C/C++</span>
    <span class="pill">Local Inference</span>
    <span class="pill">Quantization</span>
  </div>
  <p>Dependency-free C/C++ inference engine powering GGUF quantization and local LLM execution across CPUs, Metal, CUDA, and Vulkan. 5-bit to 8-bit GGUF quantization. Pure C/C++ runtime with hand-tuned SIMD, Metal, CUDA, and Vulkan kernels, hybrid CPU/GPU layer offloading, and built-in HTTP server.</p>
  <a class="tile-link" href="https://github.com/ggml-org/llama.cpp">Read source →</a>
</article>

<article class="tile">
  <h3>Ollama</h3>
  <div class="pills">
    <span class="pill">Local LLM</span>
    <span class="pill">CLI/API</span>
    <span class="pill">Model Runner</span>
    <span class="pill">Edge Dev</span>
  </div>
  <p>Developer-friendly local model runner packaging weights, Modelfiles, and an OpenAI-compatible REST API into one command. Makes pulling and running open-weight models locally as simple as running a container command in your terminal. Wraps optimized C/C++ inference backends with automatic GPU detection, structured JSON outputs, tool calling, and multimodal vision support.</p>
  <a class="tile-link" href="https://github.com/ollama/ollama">Read source →</a>
</article>

<article class="tile">
  <h3>TensorRT-LLM</h3>
  <div class="pills">
    <span class="pill">TensorRT</span>
    <span class="pill">FP8/FP4</span>
    <span class="pill">In-Flight Batching</span>
    <span class="pill">CUDA</span>
  </div>
  <p>Compiled GPU inference library squeezing maximum throughput and minimum tail latency out of NVIDIA Hopper and Blackwell clusters. Compiles transformer graphs into fused TensorRT engines tailored directly to modern NVIDIA GPU tensor cores. Supports in-flight batching, paged KV caching, FP8/NVFP4 quantization, speculative decoding, and multi-node tensor/pipeline parallelism.</p>
  <a class="tile-link" href="https://github.com/NVIDIA/TensorRT-LLM">Read source →</a>
</article>

<article class="tile">
  <h3>Open WebUI</h3>
  <div class="pills">
    <span class="pill">Self-Hosted UI</span>
    <span class="pill">RAG</span>
    <span class="pill">Ollama/vLLM</span>
    <span class="pill">Team Workspace</span>
  </div>
  <p>Extensible self-hosted AI interface connecting seamlessly to Ollama, vLLM, and OpenAI-compatible servers with built-in RAG and tools. Provides a polished private workspace for teams and labs to chat with local or self-hosted models, upload documents, and compare outputs side-by-side. Supports multi-model routing, document RAG pipelines, Python tool plugins, role-based access control, and offline air-gapped operation.</p>
  <a class="tile-link" href="https://github.com/open-webui/open-webui">Read source →</a>
</article>

<article class="tile">
  <h3>Unsloth</h3>
  <div class="pills">
    <span class="pill">Fast Fine-Tuning</span>
    <span class="pill">GRPO/RL</span>
    <span class="pill">Triton Kernels</span>
    <span class="pill">Low VRAM</span>
  </div>
  <p>Hand-tuned Triton kernel engine delivering 2x–5x faster LLM fine-tuning and GRPO reinforcement learning with up to 80% lower VRAM. Rewrites manual backward passes and RoPE/RMSNorm/Cross-Entropy operations in Triton so developers fine-tune open models rapidly on modest GPUs. Supports SFT, DPO, and GRPO reasoning RL for Llama, Qwen, DeepSeek, and Gemma models with direct GGUF and vLLM export.</p>
  <a class="tile-link" href="https://github.com/unslothai/unsloth">Read source →</a>
</article>

<article class="tile">
  <h3>Ultralytics YOLO</h3>
  <div class="pills">
    <span class="pill">Object Detection</span>
    <span class="pill">Segmentation</span>
    <span class="pill">Edge Vision</span>
    <span class="pill">TensorRT/ONNX</span>
  </div>
  <p>Real-time computer vision framework supporting detection, segmentation, pose estimation, and one-click ONNX/TensorRT/NPU export. Remains one of the fastest ways for robotics, transportation, and edge engineers to train and deploy real-time visual detectors. Unified CLI and Python API for training, tracking, and exporting models to ONNX, OpenVINO, CoreML, and TensorRT.</p>
  <a class="tile-link" href="https://github.com/ultralytics/ultralytics">Read source →</a>
</article>

<article class="tile">
  <h3>LiteLLM</h3>
  <div class="pills">
    <span class="pill">LLM Gateway</span>
    <span class="pill">Unified API</span>
    <span class="pill">Fallbacks</span>
    <span class="pill">Cost Tracking</span>
  </div>
  <p>Unified Python SDK and proxy gateway routing OpenAI-format requests across 100+ cloud APIs, vLLM, and Ollama with budget guardrails. Lets engineering teams swap between commercial APIs and self-hosted open models without changing application code. Provides automated model fallbacks, load balancing, token spend tracking, virtual API keys, and OpenTelemetry logging.</p>
  <a class="tile-link" href="https://github.com/BerriAI/litellm">Read source →</a>
</article>

<article class="tile">
  <h3>LanceDB</h3>
  <div class="pills">
    <span class="pill">Multimodal Data</span>
    <span class="pill">Lance Format</span>
    <span class="pill">Serverless Vector</span>
    <span class="pill">Zero-Copy</span>
  </div>
  <p>Embedded and serverless multimodal vector database built on the columnar Lance format for storing images, video, tables, and embeddings together. Lets ML teams run fast vector and full-text search directly from Python or object storage without spinning up separate cluster servers. Delivers 100x faster random access than Parquet for multimodal training batches alongside IVF-PQ vector indexing.</p>
  <a class="tile-link" href="https://github.com/lancedb/lancedb">Read source →</a>
</article>

<article class="tile">
  <h3>FlashAttention</h3>
  <div class="pills">
    <span class="pill">IO-Aware Attention</span>
    <span class="pill">CUDA</span>
    <span class="pill">Linear Memory</span>
    <span class="pill">Transformer Speedup</span>
  </div>
  <p>IO-aware exact attention CUDA kernels slashing Transformer memory from quadratic to linear while accelerating training and long-context inference. Reorders GPU memory reads and writes between HBM and fast on-chip SRAM so attention computes exact outputs several times faster with minimal memory. Ships FlashAttention-2 and Hopper-optimized FlashAttention-3 kernels with variable-length packing, sliding windows, and FP8 support.</p>
  <a class="tile-link" href="https://github.com/Dao-AILab/flash-attention">Read source →</a>
</article>

<article class="tile">
  <h3>Triton</h3>
  <div class="pills">
    <span class="pill">GPU Compiler</span>
    <span class="pill">Custom Kernels</span>
    <span class="pill">Python DSL</span>
    <span class="pill">MLIR</span>
  </div>
  <p>Python-embedded GPU programming language and MLIR compiler enabling researchers to write near-CUDA-speed kernels without writing CUDA C++. Allows ML engineers to write custom fused GPU operations in clean Python syntax while automatically handling shared memory tiling and coalescing.</p>
  <a class="tile-link" href="https://github.com/triton-lang/triton">Read source →</a>
</article>

<article class="tile">
  <h3>LM Evaluation Harness</h3>
  <div class="pills">
    <span class="pill">LLM Benchmarks</span>
    <span class="pill">Reproducible Evals</span>
    <span class="pill">MMLU/GSM8K</span>
    <span class="pill">vLLM/HF</span>
  </div>
  <p>The canonical open evaluation suite for standardized zero-shot and few-shot testing across hundreds of academic LLM benchmarks. Ensures that when labs report model accuracy on benchmarks like MMLU or GSM8K, everyone uses identical prompts and scoring rules. cpp, and remote APIs.</p>
  <a class="tile-link" href="https://github.com/EleutherAI/lm-evaluation-harness">Read source →</a>
</article>

<article class="tile">
  <h3>Ray</h3>
  <div class="pills">
    <span class="pill">Distributed Compute</span>
    <span class="pill">Ray Train</span>
    <span class="pill">Ray Serve</span>
    <span class="pill">RLlib</span>
  </div>
  <p>Unified distributed Python framework scaling data processing, multi-node LLM training, RL rollouts, and vLLM serving across clusters. Turns ordinary Python functions and classes into distributed cluster tasks so teams scale from one laptop to thousands of GPUs. Bundles Ray Data for multimodal ETL, Ray Train for fault-tolerant training, Ray Tune, RLlib, and Ray Serve for autoscaling inference.</p>
  <a class="tile-link" href="https://github.com/ray-project/ray">Read source →</a>
</article>

</div>
