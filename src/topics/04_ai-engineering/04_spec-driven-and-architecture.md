# Spec-Driven Development & Systems Architecture

Structured specifications, context engineering, developer productivity studies, and enterprise engineering practices.

<div class="tile-grid">

<article class="tile">
  <h3>Auto-Tuning Triton Kernels: Automatic Search and Optimization for Neural Accelerators</h3>
  <div class="pills">
    <span class="pill">Triton</span>
    <span class="pill">Compiler Optimization</span>
    <span class="pill">Auto-Tuning</span>
    <span class="pill">Kernel Synthesis</span>
  </div>
  <p>Autonomous search-space exploration over GPU memory tiling, block scheduling, and tensor core layout using code-generation models. Writing custom GPU and NPU compute kernels requires elite performance engineers. Automated co-generation models generate Triton code and optimize block layout parameters automatically. Bridges polyhedral loop analysis with automated meta-heuristic search across GPU block sizes, warp allocations, and memory tiling layouts.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2407.02279">Read source →</a>
</article>

<article class="tile">
  <h3>StarCoder 2 and The Stack v2: The Next Generation of Open Code Models</h3>
  <div class="pills">
    <span class="pill">StarCoder2</span>
    <span class="pill">The Stack v2</span>
    <span class="pill">Open Source</span>
    <span class="pill">Code Pre-training</span>
  </div>
  <p>State-of-the-art open code foundation models trained on 4+ trillion tokens of transparent, permissive source code. Built by a transparent global research consortium, StarCoder 2 provides open-weights foundation models for code, trained with opt-out mechanisms for software authors. Introduced The Stack v2, expanding source code diversity with pull requests, documentation, Kaggle notebooks, and low-resource languages. Set the new open gold-standard for 3B, 7B, and 15B parameter code models, matching models more than three times its size.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.19173">Read source →</a>
</article>

<article class="tile">
  <h3>MLIR: Scaling Compiler Infrastructure for Heterogeneous Systems</h3>
  <div class="pills">
    <span class="pill">MLIR</span>
    <span class="pill">Hardware Acceleration</span>
    <span class="pill">Compiler Dialects</span>
    <span class="pill">Infrastructure</span>
  </div>
  <p>Automating compiler lowering and affine transformation pipelines for custom heterogeneous neural accelerators. Deploying deep learning models onto new chip architectures requires building complex compiler passes. MLIR introduces reusable dialects to automate hardware lowering. Multi-level intermediate representation allowing custom hardware dialects, progressive lowering, and automated affine loop transformations.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2002.11054">Read source →</a>
</article>

<article class="tile">
  <h3>QLoRA: Efficient Finetuning of Quantized LLMs</h3>
  <div class="pills">
    <span class="pill">QLoRA</span>
    <span class="pill">4-bit NormalFloat</span>
    <span class="pill">Parameter Efficient</span>
    <span class="pill">Private AI</span>
  </div>
  <p>Adapting foundation code models to proprietary internal enterprise libraries using low-rank adaptation on on-premise hardware. Enterprises cannot send proprietary internal code to external APIs, but full model fine-tuning requires prohibitive GPU clusters. QLoRA enables fine-tuning on a single commodity GPU. Introduces 4-bit NormalFloat (NF4) quantization, Double Quantization, and Paged Optimizers to fine-tune 65B models on 48GB VRAM.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2305.14314">Read source →</a>
</article>

<article class="tile">
  <h3>In-Context Code Learning: Few-Shot Adaptation of LLMs for Proprietary SDKs</h3>
  <div class="pills">
    <span class="pill">Few-Shot</span>
    <span class="pill">In-Context Learning</span>
    <span class="pill">Proprietary SDKs</span>
    <span class="pill">Prompt Engineering</span>
  </div>
  <p>Optimizing few-shot prompt structuring to guide models through unreleased or private internal SDKs. When an enterprise releases a new internal framework, public AI models know nothing about it. This paper showed how to construct dynamic few-shot examples so models instantly learn the new syntax. Discovered that including minimal synthetic type stubs and expected call sequences within context prompts achieved near fine-tuning accuracy.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2305.14321">Read source →</a>
</article>

<article class="tile">
  <h3>InCoder: A Generative Model for Code Infilling and Synthesis</h3>
  <div class="pills">
    <span class="pill">InCoder</span>
    <span class="pill">Infilling</span>
    <span class="pill">Bidirectional Context</span>
    <span class="pill">Docstring Generation</span>
  </div>
  <p>Pioneering causal masking to enable code infilling, type prediction, and docstring synthesis from left and right context. Normal code models only generate code going downwards from top to bottom. InCoder could insert missing code into the middle of a file while reading both above and below it. Applied causal masking training where random spans of code are replaced with sentinel tokens and generated at the end of the sequence.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2204.05999">Read source →</a>
</article>

<article class="tile">
  <h3>GraphCodeBERT: Pre-training Code Representations with Data Flow and Dependency Graphs</h3>
  <div class="pills">
    <span class="pill">GraphCodeBERT</span>
    <span class="pill">Data Flow</span>
    <span class="pill">Dependency Graphs</span>
    <span class="pill">Code Representation</span>
  </div>
  <p>Incorporating semantic data flow graphs and variable dependencies into pre-trained transformer code representations. Code is not just a sequence of words like a book; it has execution flow and variable dependencies. GraphCodeBERT taught models to understand data flow graphs directly. Leverages data flow graph structures in the transformer pre-training objective, mapping how variables pass values between statements.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2009.08366">Read source →</a>
</article>

</div>
