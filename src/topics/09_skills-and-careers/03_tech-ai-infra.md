# Tech & Ai & Infra

High-demand capabilities and career signals for tech & ai & infra.

<div class="tile-grid">

<article class="tile">
  <h3>GPU Systems Programming, CUDA, Triton &amp; Compiler Kernels (MLIR)</h3>
  <div class="pills">
    <span class="pill">CUDA</span>
    <span class="pill">Triton</span>
    <span class="pill">MLIR</span>
    <span class="pill">Operator Fusion</span>
  </div>
  <p>Writing memory-coalesced, SRAM-tiled GPU kernels and compiler passes that eliminate HBM bottlenecks in attention, GEMM, and quantized inference. See the linked primary source for full technical details, methodology, and benchmarks.</p>
  <a class="tile-link" href="https://triton-lang.org/main/getting-started/tutorials/index.html">Read source →</a>
</article>

<article class="tile">
  <h3>Distributed Training &amp; High-Throughput LLM Serving Systems</h3>
  <div class="pills">
    <span class="pill">FSDP2</span>
    <span class="pill">Tensor Parallel</span>
    <span class="pill">PagedAttention</span>
    <span class="pill">NCCL/RDMA</span>
  </div>
  <p>Scaling models across hundreds of GPUs via 4D parallelism (DP/TP/PP/EP) and serving millions of tokens/sec using continuous batching and disaggregated prefill-decode. See the linked primary source for full technical details, methodology, and benchmarks.</p>
  <a class="tile-link" href="https://pytorch.org/docs/stable/distributed.html">Read source →</a>
</article>

<article class="tile">
  <h3>Edge AI, Sub-Byte Quantization &amp; Embedded NPU Deployment</h3>
  <div class="pills">
    <span class="pill">EdgeAI</span>
    <span class="pill">Quantization</span>
    <span class="pill">ExecuTorch</span>
    <span class="pill">TinyML</span>
  </div>
  <p>Compressing neural networks into INT4/INT2/ternary representations and compiling deterministic runtimes onto mobile NPUs, automotive SoCs, and milliwatt microcontrollers. See the linked primary source for full technical details, methodology, and benchmarks.</p>
  <a class="tile-link" href="https://pytorch.org/executorch/stable/index.html">Read source →</a>
</article>

<article class="tile">
  <h3>High-Performance Systems Languages (Rust &amp; Modern C++) for AI Runtimes</h3>
  <div class="pills">
    <span class="pill">Rust</span>
    <span class="pill">C++20</span>
    <span class="pill">SIMD</span>
    <span class="pill">Zero-Copy IPC</span>
  </div>
  <p>Building memory-safe tokenizers, vector search engines, local inference runtimes, and Python-native extensions (PyO3/nanobind) without GC pauses or GIL bottlenecks. See the linked primary source for full technical details, methodology, and benchmarks.</p>
  <a class="tile-link" href="https://doc.rust-lang.org/book/">Read source →</a>
</article>

<article class="tile">
  <h3>Cloud-Native GPU Scheduling, Kubernetes &amp; Multi-Tenant Compute Infra</h3>
  <div class="pills">
    <span class="pill">Kubernetes</span>
    <span class="pill">Kueue</span>
    <span class="pill">MIG/RDMA</span>
    <span class="pill">Cluster Autoscaling</span>
  </div>
  <p>Orchestrating multi-tenant GPU clusters with topology-aware gang scheduling, fractional GPU sharing, health checks, and elastic spot recovery. See the linked primary source for full technical details, methodology, and benchmarks.</p>
  <a class="tile-link" href="https://kubernetes.io/docs/concepts/scheduling-eviction/">Read source →</a>
</article>

</div>
