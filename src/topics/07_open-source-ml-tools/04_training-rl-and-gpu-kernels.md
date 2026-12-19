# Training, RL, Kernels & Core Frameworks

Distributed training, RL post-training, custom GPU kernels, compilers, and foundational ML libraries.

<div class="tile-grid">

<article class="tile">
  <h3>FlashMLA</h3>
  <div class="pills">
    <span class="pill">MLA</span>
    <span class="pill">CUDA Kernels</span>
    <span class="pill">Hopper</span>
    <span class="pill">Paged KV Cache</span>
  </div>
  <p>Efficient Multi-Head Latent Attention (MLA) decoding kernels optimized for Hopper GPUs with variable-length sequence and paged KV-cache support. Squeezes near-theoretical memory-bandwidth performance out of Hopper GPUs during decoding for models using compressed Multi-Head Latent Attention. Supports BF16 and FP8 KV caches with 64-block paged KV management and up to 3000 GB/s memory bandwidth on H800 SXM5 GPUs.</p>
  <a class="tile-link" href="https://github.com/deepseek-ai/FlashMLA">Read source →</a>
</article>

<article class="tile">
  <h3>DeepGEMM</h3>
  <div class="pills">
    <span class="pill">FP8</span>
    <span class="pill">GEMM</span>
    <span class="pill">MoE</span>
    <span class="pill">JIT Compilation</span>
  </div>
  <p>Lightweight, clean FP8 GEMM library supporting dense and Mixture-of-Experts (MoE) grouped matrix multiplications with fine-grained scaling on Hopper GPUs. Replaces opaque, bloated vendor matrix-multiplication libraries with a concise JIT-compiled FP8 kernel suite tailored for MoE transformers. Implements normal dense GEMMs and contiguous/masked grouped GEMMs for MoE routing with fine-grained 1x128 / 128x128 block scaling.</p>
  <a class="tile-link" href="https://github.com/deepseek-ai/DeepGEMM">Read source →</a>
</article>

<article class="tile">
  <h3>Isaac Lab</h3>
  <div class="pills">
    <span class="pill">Sim-to-Real</span>
    <span class="pill">GPU Physics</span>
    <span class="pill">Humanoid RL</span>
    <span class="pill">Robotics</span>
  </div>
  <p>Modular GPU-accelerated robot learning framework simulating thousands of parallel legged, wheeled, and humanoid environments for sim-to-real transfer. Runs thousands of virtual robots in parallel on GPUs so locomotion and manipulation policies train in minutes instead of weeks. Integrates tiled camera rendering, domain randomization, teleoperation pipelines, and multi-GPU RL training wrappers.</p>
  <a class="tile-link" href="https://github.com/isaac-sim/IsaacLab">Read source →</a>
</article>

<article class="tile">
  <h3>Genesis</h3>
  <div class="pills">
    <span class="pill">Multi-Physics</span>
    <span class="pill">Differentiable Sim</span>
    <span class="pill">43M FPS</span>
    <span class="pill">Embodied AI</span>
  </div>
  <p>Python-native universal multi-physics platform uniting rigid-body, MPM soft-body, fluid, and differentiable simulation for embodied AI. Simulates not just rigid robot joints, but deformable cloth, liquids, and soft grippers in pure Python at ultra-high GPU throughput. Combines rigid, MPM, SPH, and FEM solvers with photorealistic ray-traced rendering and automated scene generation.</p>
  <a class="tile-link" href="https://github.com/Genesis-Embodied-AI/Genesis">Read source →</a>
</article>

<article class="tile">
  <h3>ComfyUI</h3>
  <div class="pills">
    <span class="pill">Node Graph</span>
    <span class="pill">Diffusion Workflow</span>
    <span class="pill">Video Gen</span>
    <span class="pill">Local Studio</span>
  </div>
  <p>Node-based execution engine and visual graph interface for reproducible, multi-stage image, video, and multimodal diffusion pipelines. Turns complex generative media pipelines into shareable visual node graphs where every sampler, LoRA, and ControlNet step is transparent. Executes only changed graph nodes with smart VRAM management, custom node extensions, and headless API execution for production backends.</p>
  <a class="tile-link" href="https://github.com/Comfy-Org/ComfyUI">Read source →</a>
</article>

<article class="tile">
  <h3>PEFT (Parameter-Efficient Fine-Tuning)</h3>
  <div class="pills">
    <span class="pill">LoRA</span>
    <span class="pill">QLoRA</span>
    <span class="pill">DoRA</span>
    <span class="pill">Adapters</span>
  </div>
  <p>Standard library for adapting massive pretrained foundation models via LoRA, QLoRA, DoRA, and composable lightweight adapters. Instead of updating billions of weights, PEFT freezes the base model and trains tiny adapter matrices—cutting fine-tuning hardware needs dramatically. Implements LoRA, QLoRA, DoRA, AdaLoRA, and multi-adapter hot-swapping across language, vision, audio, and diffusion models.</p>
  <a class="tile-link" href="https://github.com/huggingface/peft">Read source →</a>
</article>

<article class="tile">
  <h3>Hugging Face Diffusers</h3>
  <div class="pills">
    <span class="pill">Diffusion</span>
    <span class="pill">DiT</span>
    <span class="pill">Image &amp; Video Gen</span>
    <span class="pill">Flow Matching</span>
  </div>
  <p>Modular library for state-of-the-art image, video, and 3D diffusion transformers, flow-matching schedulers, and LoRA training. Provides clean, composable building blocks for running and customizing open-weight image and video generation models. Unifies UNet and Diffusion Transformer (DiT) backbones, noise/flow schedulers, ControlNet conditioning, and FP8 offloading.</p>
  <a class="tile-link" href="https://github.com/huggingface/diffusers">Read source →</a>
</article>

<article class="tile">
  <h3>bitsandbytes</h3>
  <div class="pills">
    <span class="pill">4-Bit NF4</span>
    <span class="pill">8-Bit Optimizers</span>
    <span class="pill">QLoRA</span>
    <span class="pill">Quantization</span>
  </div>
  <p>Lightweight 8-bit and 4-bit NormalFloat quantization library enabling QLoRA fine-tuning of 70B-class models on single workstation GPUs. Shrinks neural weights and optimizer states into 4-bit and 8-bit formats on the fly so large models fit onto affordable GPUs. int8() mixed-precision decomposition, and 4-bit NF4 double-quantization kernels.</p>
  <a class="tile-link" href="https://github.com/bitsandbytes-foundation/bitsandbytes">Read source →</a>
</article>

<article class="tile">
  <h3>MuJoCo</h3>
  <div class="pills">
    <span class="pill">Physics Engine</span>
    <span class="pill">MJX/JAX</span>
    <span class="pill">Robotics RL</span>
    <span class="pill">Biomechanics</span>
  </div>
  <p>Fast, contact-accurate multi-joint physics engine with GPU/TPU-accelerated MJX backend for robotics control, locomotion, and sim-to-real RL. Standard physics simulator where legged robots, dexterous hands, and manipulators learn balance and grasping before physical deployment. Offers exact generalized-coordinate contact dynamics, C/Python bindings, and JAX/Warp GPU-parallelized simulation (MJX).</p>
  <a class="tile-link" href="https://github.com/google-deepmind/mujoco">Read source →</a>
</article>

<article class="tile">
  <h3>DeepSpeed</h3>
  <div class="pills">
    <span class="pill">ZeRO</span>
    <span class="pill">Distributed Training</span>
    <span class="pill">CPU/NVMe Offload</span>
    <span class="pill">Large Scale</span>
  </div>
  <p>Distributed training optimization suite pioneering ZeRO memory sharding, NVMe offloading, and multi-node parallelism for giant models. Eliminates duplicate optimizer, gradient, and parameter copies across GPUs so clusters can train vastly larger models without running out of VRAM. Features ZeRO-1/2/3 partitioning, ZeRO-Offload to CPU/NVMe, Ulysses sequence parallelism for ultra-long contexts, and pipeline engines.</p>
  <a class="tile-link" href="https://github.com/microsoft/DeepSpeed">Read source →</a>
</article>

<article class="tile">
  <h3>Hugging Face Datasets</h3>
  <div class="pills">
    <span class="pill">Arrow</span>
    <span class="pill">Data Streaming</span>
    <span class="pill">Benchmarks</span>
    <span class="pill">Pretraining</span>
  </div>
  <p>Zero-copy Apache Arrow dataset engine enabling fast memory-mapped loading and streaming of terabyte-scale ML corpora. Eliminates custom data loader headaches by letting teams stream or memory-map massive text, image, and audio datasets in one line of code. Uses memory-mapped Arrow tables for minimal RAM overhead, multiprocess tokenization mapping, and Parquet/WebDataset interoperability.</p>
  <a class="tile-link" href="https://github.com/huggingface/datasets">Read source →</a>
</article>

<article class="tile">
  <h3>PyTorch Lightning</h3>
  <div class="pills">
    <span class="pill">Training Loop</span>
    <span class="pill">Distributed</span>
    <span class="pill">Mixed Precision</span>
    <span class="pill">PyTorch</span>
  </div>
  <p>Structured PyTorch training framework eliminating boilerplate for multi-GPU DDP/FSDP, precision scaling, and reproducible research. Separates scientific model logic from distributed systems plumbing so researchers don't rewrite checkpointing, logging, and multi-GPU loops. Integrates Fabric and LightningModule abstractions with native FSDP, DeepSpeed, mixed precision, and automated callback hooks.</p>
  <a class="tile-link" href="https://github.com/Lightning-AI/pytorch-lightning">Read source →</a>
</article>

<article class="tile">
  <h3>JAX</h3>
  <div class="pills">
    <span class="pill">Autodiff</span>
    <span class="pill">XLA</span>
    <span class="pill">TPU/GPU</span>
    <span class="pill">Functional ML</span>
  </div>
  <p>Composable NumPy-style function transformations (grad, jit, vmap, shard_map) compiled via XLA for frontier research on GPUs and TPUs. JAX turns pure Python and NumPy math into ultra-fast compiled accelerator kernels with automatic differentiation and effortless multi-chip sharding. Supports composable grad, jit, and vmap transforms alongside native SPMD tensor sharding for massive foundation model training and scientific computing.</p>
  <a class="tile-link" href="https://github.com/jax-ml/jax">Read source →</a>
</article>

<article class="tile">
  <h3>Hugging Face Transformers</h3>
  <div class="pills">
    <span class="pill">Foundation Models</span>
    <span class="pill">Multimodal</span>
    <span class="pill">Tokenizers</span>
    <span class="pill">Model Hub</span>
  </div>
  <p>The universal model definition library hosting hundreds of thousands of open-weight text, vision, audio, and multimodal architectures. Gives researchers and engineers one consistent Python interface to load, inspect, train, and run nearly every major open-weight model released. Standardizes model weights, tokenizers, generation APIs, quantization integrations, and multimodal processors across PyTorch and JAX.</p>
  <a class="tile-link" href="https://github.com/huggingface/transformers">Read source →</a>
</article>

<article class="tile">
  <h3>Optuna</h3>
  <div class="pills">
    <span class="pill">Hyperparameter Search</span>
    <span class="pill">Bayesian Optimization</span>
    <span class="pill">Pruning</span>
    <span class="pill">AutoML</span>
  </div>
  <p>Define-by-run hyperparameter optimization framework featuring TPE samplers, early-stopping pruners, and distributed multi-worker studies. Automatically finds optimal learning rates, architectures, and regularization parameters without hardcoding rigid search grids. Supports conditional Pythonic search spaces, Tree-structured Parzen Estimators (TPE), multi-objective optimization, and trial pruning.</p>
  <a class="tile-link" href="https://github.com/optuna/optuna">Read source →</a>
</article>

<article class="tile">
  <h3>DVC (Data Version Control)</h3>
  <div class="pills">
    <span class="pill">Data Versioning</span>
    <span class="pill">Reproducible Pipelines</span>
    <span class="pill">Git-for-Data</span>
    <span class="pill">MLOps</span>
  </div>
  <p>Git-native versioning for large datasets, model checkpoints, and reproducible DAG pipelines stored in S3, GCS, or local remotes. Keeps multi-gigabyte datasets and model weights out of git while letting engineers switch dataset versions with standard git checkout. Tracks data hashes via lightweight pointer files, executes cached pipeline DAGs, and integrates seamlessly with CI/CD.</p>
  <a class="tile-link" href="https://github.com/iterative/dvc">Read source →</a>
</article>

<article class="tile">
  <h3>PyTorch</h3>
  <div class="pills">
    <span class="pill">Deep Learning</span>
    <span class="pill">Tensors</span>
    <span class="pill">torch.compile</span>
    <span class="pill">Python/C++</span>
  </div>
  <p>compile optimization, and large-scale training. PyTorch is the primary coding framework used by ML researchers and engineers worldwide to build, train, and deploy neural networks in Python. compile graph capture, distributed FSDP2 training, and hardware backends across CUDA, ROCm, and MPS.</p>
  <a class="tile-link" href="https://github.com/pytorch/pytorch">Read source →</a>
</article>

<article class="tile">
  <h3>Keras 3 (Multi-Backend Deep Learning)</h3>
  <div class="pills">
    <span class="pill">Multi-Backend</span>
    <span class="pill">JAX/PyTorch/TF</span>
    <span class="pill">KerasHub</span>
    <span class="pill">Python</span>
  </div>
  <p>High-level neural network API supporting seamless execution across JAX, TensorFlow, and PyTorch backends. Lets ML engineers write a model definition once and run it interchangeably on JAX, PyTorch, or TensorFlow depending on hardware needs. Provides ergonomic layer abstractions, KerasHub pretrained models, LoRA fine-tuning workflows, and distributed model parallelism.</p>
  <a class="tile-link" href="https://github.com/keras-team/keras">Read source →</a>
</article>

</div>
