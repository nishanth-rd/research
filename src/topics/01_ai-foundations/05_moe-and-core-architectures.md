# MoE, Attention & Core Foundations

Sparse mixture-of-experts, latent attention, KV-cache efficiency, and landmark foundation model architectures.

<div class="tile-grid">

<article class="tile">
  <h3>Mooncake: A KVCache-Centric Disaggregated Architecture for LLM Serving</h3>
  <div class="pills">
    <span class="pill">Disaggregated Serving</span>
    <span class="pill">KV Cache Pool</span>
    <span class="pill">Datacenter Infra</span>
    <span class="pill">Scheduling</span>
  </div>
  <p>Separates prefill and decode pools around a distributed CPU/DRAM/SSD KV-cache store with overload-aware early rejection for high-load serving. Prompt processing (prefill) and token generation (decoding) have opposite hardware bottlenecks; Mooncake separates them around a shared cluster-wide KV-cache memory pool. Builds a KVCache-centric disaggregated scheduler (Conductor) that maximizes prefix reuse across DRAM/SSD tiers while enforcing SLOs under burst traffic. Enabled 59%–498% higher effective request throughput on long-context production traces compared to colocated serving.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2407.00079">Read source →</a>
</article>

<article class="tile">
  <h3>Gemma 2: Improving Open Language Models at Practical Sizes</h3>
  <div class="pills">
    <span class="pill">Gemma 2</span>
    <span class="pill">Knowledge Distillation</span>
    <span class="pill">Interleaved Attention</span>
    <span class="pill">Efficiency</span>
  </div>
  <p>Packs frontier-class performance into practical 9B and 27B parameter footprints via large-scale logit distillation. Proves that you don't need a giant 70B+ parameter model for enterprise tasks. By distilling knowledge into 9B and 27B sizes, Gemma 2 runs on a single consumer GPU. Integrates interleaved local sliding-window attention and global attention with soft-capping logit constraints to prevent numerical gradient overflow.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2408.00118">Read source →</a>
</article>

<article class="tile">
  <h3>DistServe: Disaggregating Prefill and Decoding for Goodput-Optimized LLM Serving</h3>
  <div class="pills">
    <span class="pill">DistServe</span>
    <span class="pill">Prefill-Decode Split</span>
    <span class="pill">LLM Serving</span>
    <span class="pill">Goodput</span>
  </div>
  <p>Pioneers assigning separate GPU pools and parallelism strategies to prefill versus decoding phases to eliminate TTFT/TPOT interference. Mixing prompt-reading and word-generation on the same GPU causes latency spikes; DistServe splits them onto dedicated GPUs tuned for each phase. Formulates goodput optimization under independent Time-to-First-Token (TTFT) and Time-Per-Output-Token (TPOT) SLOs via bandwidth-aware placement. 4x higher request rate meeting strict latency SLOs compared to unified batching engines.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.09670">Read source →</a>
</article>

<article class="tile">
  <h3>StarCoder 2 and The Stack v2: The Next Generation of Open Code LLMs</h3>
  <div class="pills">
    <span class="pill">StarCoder2</span>
    <span class="pill">The Stack v2</span>
    <span class="pill">Open Governance</span>
    <span class="pill">Code LLMs</span>
  </div>
  <p>Trained on 600+ programming languages from The Stack v2 with full transparency and open dataset governance. A transparent, legally compliant open-source coding model family built by a global research coalition to advance trustworthy code generation. Trained on The Stack v2 (over 900B tokens across 619 programming languages) with an opt-out mechanism for open-source software developers. The 15B StarCoder2 model matched older 33B code models while setting a gold standard for open ethical AI training datasets.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.19173">Read source →</a>
</article>

<article class="tile">
  <h3>FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-Precision</h3>
  <div class="pills">
    <span class="pill">FlashAttention-3</span>
    <span class="pill">FP8 Acceleration</span>
    <span class="pill">Hopper Tensor Cores</span>
    <span class="pill">Kernel Optimization</span>
  </div>
  <p>Speeds up attention on modern GPUs by overlapping asynchronous tensor memory transfers with low-precision FP8 math. Modern AI chips spend most of their time waiting for data to travel from memory to calculation units. FlashAttention-3 organizes this traffic so data arrives exactly when processors are ready. Exploits modern GPU asynchronous tensor memory accelerators (TMA) and warp-specialization to completely hide memory transfer latency behind matrix computations.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2407.08608">Read source →</a>
</article>

<article class="tile">
  <h3>DeepSeek-V3: Multi-Head Latent Attention (MLA) and DualPipe Parallelism</h3>
  <div class="pills">
    <span class="pill">MoE</span>
    <span class="pill">MLA</span>
    <span class="pill">DualPipe</span>
    <span class="pill">FP8 Training</span>
  </div>
  <p>Adopts Multi-Head Latent Attention (introduced in DeepSeek-V2) alongside auxiliary-loss-free MoE load balancing, FP8 mixed-precision training, DualPipe parallelism, and Multi-Token Prediction. DeepSeek-V3 is a 671B parameter Mixture-of-Experts model that activates only 37B parameters per token, making it vastly cheaper to run than dense alternatives. Retains and scales DeepSeek-V2's Multi-Head Latent Attention (MLA) for low-rank KV-cache compression, while introducing auxiliary-loss-free load balancing, Multi-Token Prediction (MTP), FP8 training, and DualPipe communication-compute overlap. Matches closed frontier model benchmarks at a fraction of training and inference costs, proving architectural efficiency beats brute hardware scale.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2412.19437">Read source →</a>
</article>

<article class="tile">
  <h3>QLoRA: Efficient Finetuning of Quantized LLMs</h3>
  <div class="pills">
    <span class="pill">QLoRA</span>
    <span class="pill">4-Bit NormalFloat</span>
    <span class="pill">Double Quantization</span>
    <span class="pill">PEFT</span>
  </div>
  <p>Enabled fine-tuning a 65B parameter model on a single 48GB consumer GPU without performance degradation. Fine-tuning a massive AI model once required $100,000 enterprise GPU clusters. QLoRA made it possible to fine-tune giant 65B models on a single workstation GPU. Introduces 4-bit NormalFloat (NF4), an information-theoretically optimal quantile distribution, paired with Double Quantization and Paged Optimizers.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2305.14314">Read source →</a>
</article>

<article class="tile">
  <h3>FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning</h3>
  <div class="pills">
    <span class="pill">FlashAttention-2</span>
    <span class="pill">GPU Kernel</span>
    <span class="pill">CUDA Parallelism</span>
    <span class="pill">Hardware Efficiency</span>
  </div>
  <p>Redesigned attention parallelism across GPU thread blocks to achieve up to 73% of theoretical peak matrix compute. Rewrote the low-level mathematics inside GPUs to eliminate wasted clock cycles during transformer attention, cutting training time in half. Tweaks the online softmax algorithm to reduce non-matmul operations and parallelizes across sequence length dimensions rather than batch dimensions alone. Yielded a 2x speedup over the original FlashAttention, becoming the universal attention kernel adopted across virtually all LLM libraries.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2307.08691">Read source →</a>
</article>

<article class="tile">
  <h3>Efficient Memory Management for Large Language Model Serving with PagedAttention (vLLM)</h3>
  <div class="pills">
    <span class="pill">vLLM</span>
    <span class="pill">PagedAttention</span>
    <span class="pill">KV Cache</span>
    <span class="pill">High-Throughput Serving</span>
  </div>
  <p>Inspired by OS virtual memory paging to eliminate 96% of KV cache waste and boost LLM serving throughput by up to 4x. Serving AI models used to waste up to 80% of GPU memory because RAM was reserved in advance for worst-case text lengths. PagedAttention borrows virtual memory paging from operating systems to share memory dynamically. Stores continuous Key-Value cache vectors in non-contiguous virtual memory blocks, enabling near-zero memory fragmentation.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2309.06180">Read source →</a>
</article>

<article class="tile">
  <h3>Training Compute-Optimal Large Language Models (Chinchilla)</h3>
  <div class="pills">
    <span class="pill">Scaling Laws</span>
    <span class="pill">Compute Optimal</span>
    <span class="pill">Data Efficiency</span>
    <span class="pill">Model Architecture</span>
  </div>
  <p>Proved that contemporary LLMs were severely undertrained and established modern compute-optimal scaling rules. Disproved the belief that parameter count was everything; showed that smaller models trained on vastly more high-quality data are much cheaper, faster, and smarter. Disproved the Kaplan et al. scaling law, demonstrating that for compute-optimal training, model size and token count should scale in equal 1:1 proportions.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2203.15556">Read source →</a>
</article>

<article class="tile">
  <h3>PaLM: Scaling Language Modeling with Pathways</h3>
  <div class="pills">
    <span class="pill">PaLM</span>
    <span class="pill">540B Parameters</span>
    <span class="pill">Pathways</span>
    <span class="pill">TPU Pod Scaling</span>
  </div>
  <p>Trained across two 3072-chip TPU v4 Pods using client-server Pathways distributed orchestration. Google trained a 540-billion parameter model across thousands of TPU accelerator chips simultaneously, demonstrating breakthrough capabilities in understanding jokes, sarcasm, and complex code. Leveraged the Pathways distributed system to train across two separate TPU v4 clusters over data centers without pipeline parallel pipelining bubbles. Achieved breakthrough scores on BIG-bench, proving that large models exhibit qualitative leaps in logical deduction and multilingual translation.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2204.02311">Read source →</a>
</article>

<article class="tile">
  <h3>OPT: Open Pre-trained Transformer Language Models</h3>
  <div class="pills">
    <span class="pill">OPT-175B</span>
    <span class="pill">Open Science</span>
    <span class="pill">Logbook Transparency</span>
    <span class="pill">Transformer</span>
  </div>
  <p>The first 175B parameter model weights shared openly with the research community alongside training logbooks. Before OPT, 175B models were locked behind commercial paywalled APIs. Meta released the weights and training logbooks of a 175B model freely to academic researchers. A dense 175B transformer matching GPT-3 architecture, accompanied by a complete raw logbook documenting hardware failures and loss spikes during training.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2205.01068">Read source →</a>
</article>

<article class="tile">
  <h3>Constitutional AI: Harmlessness from AI Feedback</h3>
  <div class="pills">
    <span class="pill">Constitutional AI</span>
    <span class="pill">RLAIF</span>
    <span class="pill">AI Alignment</span>
    <span class="pill">Self-Correction</span>
  </div>
  <p>Pioneered Reinforcement Learning from AI Feedback (RLAIF) using a set of written constitutional principles. Instead of paying thousands of human contractors to manually review and flag toxic responses, Constitutional AI gives the model a written 'constitution' and trains it to critique and correct itself. Introduces Reinforcement Learning from AI Feedback (RLAIF), using an automated model judge guided by written principles to generate preference rankings. Produced non-evasive, harmless conversational models without human labeling bottlenecks, establishing the primary safety alignment architecture used today.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2212.08073">Read source →</a>
</article>

</div>
