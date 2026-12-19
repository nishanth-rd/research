# State Space & Sub-Quadratic Models

Linear-time sequence models, hybrid attention blocks, and sub-quadratic architectures for long-context efficiency.

<div class="tile-grid">

<article class="tile">
  <h3>Mamba-3: Improved Sequence Modeling Using State Space Principles</h3>
  <div class="pills">
    <span class="pill">Mamba-3</span>
    <span class="pill">State Space Models</span>
    <span class="pill">MIMO</span>
    <span class="pill">Sub-Quadratic Inference</span>
  </div>
  <p>Introduces complex-valued state updates and MIMO recurrence to advance inference-first sub-quadratic sequence modeling. Standard attention slows down as conversations grow long; Mamba-3 upgrades linear-time state space models so they track complex context and run fast during token decoding without losing accuracy. Formulates a more expressive recurrence from SSM discretization, introduces complex-valued state updates for richer state tracking, and adds a Multi-Input, Multi-Output (MIMO) structure. 8 points on downstream benchmarks and matches Mamba-2 perplexity using half the state size.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2603.15569">Read source →</a>
</article>

<article class="tile">
  <h3>MiniMax-01: Scaling Foundation Models with Lightning Linear Attention</h3>
  <div class="pills">
    <span class="pill">Linear Attention</span>
    <span class="pill">Hybrid MoE</span>
    <span class="pill">4M Context</span>
    <span class="pill">Constant Memory</span>
  </div>
  <p>Deploys hybrid Lightning Linear Attention allowing 4-million-token context processing with constant memory inference. Conventional AI models run out of memory on huge codebases; MiniMax-01 uses lightning linear attention to process 4 million tokens with steady, constant RAM usage. Formulates tile-based block Lightning Attention, achieving true O(1) inference memory overhead without sacrificing language modeling perplexity. Delivers 10x higher serving throughput on ultra-long context prompts compared to standard FlashAttention-2 Transformer baselines.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2501.08313">Read source →</a>
</article>

<article class="tile">
  <h3>NVIDIA Nemotron 3: Efficient and Open Intelligence with Hybrid Mamba-Transformer MoE</h3>
  <div class="pills">
    <span class="pill">Nemotron 3</span>
    <span class="pill">Hybrid MoE</span>
    <span class="pill">Mamba-Transformer</span>
    <span class="pill">NVFP4</span>
  </div>
  <p>Open-weight Nano, Super, and Ultra family pairing Mixture-of-Experts with Mamba-Transformer layers and 1M-token context. Combines linear-time Mamba blocks with attention and Mixture-of-Experts routing so open models handle million-token agent workflows at high serving throughput. Incorporates LatentMoE routing, NVFP4 low-precision training, Multi-Token Prediction (MTP), and multi-environment reinforcement learning for tool use and reasoning budget control. Delivers strong agentic reasoning and long-context throughput across Nano, Super, and Ultra tiers for enterprise self-hosting.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2512.20856">Read source →</a>
</article>

<article class="tile">
  <h3>Jamba: A Hybrid Transformer-Mamba Language Model</h3>
  <div class="pills">
    <span class="pill">Jamba</span>
    <span class="pill">Hybrid Architecture</span>
    <span class="pill">Mamba-Transformer</span>
    <span class="pill">MoE</span>
  </div>
  <p>The first production-grade hybrid architecture combining Mamba state-space blocks with Transformer attention and MoE. Transformers have great memory recall but use too much RAM; Mamba uses minimal RAM but sometimes struggles with complex recall. Jamba combines both into one unified architecture. Interleaves Transformer attention layers (1 out of every 8 layers) with Mamba state-space blocks and sparse MoE feedforward layers across 52B parameters.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2403.19887">Read source →</a>
</article>

<article class="tile">
  <h3>Mamba-2: Transformers are SSMs — Generalized State Space Duality</h3>
  <div class="pills">
    <span class="pill">State Space Models</span>
    <span class="pill">Mamba-2</span>
    <span class="pill">Linear Attention</span>
    <span class="pill">Hardware Efficiency</span>
  </div>
  <p>Unifies structured State Space Models (SSMs) and linear attention mechanisms via State Space Duality (SSD). Standard transformers slow down on long text due to quadratic scaling; Mamba-2 processes sequences with linear complexity (O(N)), handling massive documents rapidly. Formulates State Space Duality, proving selective SSMs and linear attention are mathematically equivalent, unlocking fast GPU matrix multiplication. Matches Transformer language modeling quality across multi-billion parameter scales while executing with 2–8x faster training and bounded inference memory.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2405.21060">Read source →</a>
</article>

</div>
