# Interpretability, Alignment & Confidential Compute

Mechanistic interpretability, alignment auditing, privacy-preserving inference, and hardware-backed execution guarantees.

<div class="tile-grid">

<article class="tile">
  <h3>Confidential LLM Inference: Performance and Cost Across CPU and GPU TEEs</h3>
  <div class="pills">
    <span class="pill">Confidential AI</span>
    <span class="pill">GPU TEE</span>
    <span class="pill">Privacy</span>
    <span class="pill">Cloud Security</span>
  </div>
  <p>Benchmarks hardware-encrypted CPU and GPU Trusted Execution Environments (TEEs) for serving LLMs with cryptographic prompt and weight privacy. Enterprises want cloud GPU speed without exposing proprietary weights or sensitive user prompts to cloud operators; confidential GPU TEEs encrypt memory end-to-end. Systematically evaluates PCIe bounce-buffer overheads, attestation, and KV-cache transfer costs across CPU-only and GPU TEE LLM serving stacks. Shows modern GPU TEEs deliver near-native inference throughput at modest overhead, making regulated cloud AI deployment practical.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2509.18886">Read source →</a>
</article>

<article class="tile">
  <h3>Scaling and Evaluating Sparse Autoencoders</h3>
  <div class="pills">
    <span class="pill">Sparse Autoencoders</span>
    <span class="pill">Interpretability</span>
    <span class="pill">TopK Activation</span>
    <span class="pill">Scaling Laws</span>
  </div>
  <p>Establishes scaling laws and TopK autoencoder architectures for decomposing up to 16 million latent features inside frontier LLMs. Provides the engineering recipe and scaling laws for training massive sparse autoencoders that reveal clean concepts inside large language models. Introduces TopK activation functions to eliminate dead latents and establish predictable reconstruction-sparsity tradeoffs. Demonstrated clean feature extraction at 16M latent scale on GPT-4-class activations and released open-source code and models.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2406.04093">Read source →</a>
</article>

<article class="tile">
  <h3>Confidential Computing on NVIDIA Hopper GPUs: A Performance Benchmark Study</h3>
  <div class="pills">
    <span class="pill">Hopper TEE</span>
    <span class="pill">Hardware Security</span>
    <span class="pill">CUDA</span>
    <span class="pill">Confidential Compute</span>
  </div>
  <p>Micro-benchmarks memory encryption and host-device transfer overhead on Hopper confidential GPUs across AI inference and training workloads. Measures the exact real-world speed penalty of turning on hardware confidential computing on modern datacenter GPUs. Profiles kernel launch, encrypted PCIe transfers, and memory-bound LLM decoding versus compute-bound prefill under TEE isolation. Demonstrates that large compute-heavy transformer phases incur minimal overhead while identifying I/O batching optimizations.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2409.03992">Read source →</a>
</article>

</div>
