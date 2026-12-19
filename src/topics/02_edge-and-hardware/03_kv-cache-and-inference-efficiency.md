# KV Cache & Inference Efficiency

Memory-bandwidth optimization, speculative decoding, cache eviction, and runtime techniques that cut latency and power.

<div class="tile-grid">

<article class="tile">
  <h3>TinyVLA: Towards Fast, Data-Efficient Vision-Language-Action Models for Robotic Manipulation</h3>
  <div class="pills">
    <span class="pill">TinyVLA</span>
    <span class="pill">Micro-Robots</span>
    <span class="pill">Edge Embodiment</span>
    <span class="pill">Diffusion Policy</span>
  </div>
  <p>Packs multimodal physical robot control into a compact vision-language-action backbone paired with a fast diffusion policy decoder. Heavy robotic foundation models are too slow for real-time manipulation; TinyVLA pairs compact multimodal backbones with diffusion decoders for fast, data-efficient edge control. Initializes policies from high-speed multimodal models and integrates a diffusion policy head during fine-tuning without massive pre-training. Outperforms much larger OpenVLA baselines in both inference speed and real-world manipulation success under strict edge compute budgets.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2409.12514">Read source →</a>
</article>

<article class="tile">
  <h3>NPU Hardware Evaluation v1.0: A Comparative Study of Edge AI Inference Accelerators</h3>
  <div class="pills">
    <span class="pill">Edge NPU</span>
    <span class="pill">ASIC Accelerators</span>
    <span class="pill">Power Efficiency</span>
    <span class="pill">Hardware Benchmark</span>
  </div>
  <p>Benchmarks 10 edge NPUs—spanning discrete ASICs, SoC DSPs, and integrated client NPUs—across 12 reference CNN and transformer workloads. Comparing real-world edge AI chips is difficult because peak TOPS specs rarely match reality. This study systematically benchmarks 10 edge NPUs on throughput, latency, power, and SDK maturity. Evaluates ASIC NPUs (Hailo, Axelera, EdgeCortix), mobile SoC DSPs, and integrated client NPUs (Lunar Lake, XDNA2) against a TensorRT GPU baseline across 12 vision and transformer models.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2609.13166">Read source →</a>
</article>

<article class="tile">
  <h3>LLM in a Flash: Efficient Large Language Model Inference with Limited Memory</h3>
  <div class="pills">
    <span class="pill">Flash Memory</span>
    <span class="pill">Windowing</span>
    <span class="pill">Row-Column Bundling</span>
    <span class="pill">Low-DRAM</span>
  </div>
  <p>Runs models exceeding available DRAM by storing weights in flash memory and minimizing I/O reads via sparsity-aware loading. When a model is larger than a device's RAM, naive swapping from flash storage stalls generation; this system reads only the active neurons needed for each token. Introduces sliding-window neuron caching and row-column bundling to maximize sequential flash throughput and reduce transfer overhead. Enables inference for models twice the size of available DRAM with 4–5x CPU and 20–25x GPU speedups over naive flash loading.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2312.11514">Read source →</a>
</article>

<article class="tile">
  <h3>Unlocking the Apple Neural Engine: Reverse-Engineered Micro-Ops for 38 TOPS Edge Models</h3>
  <div class="pills">
    <span class="pill">Apple Silicon</span>
    <span class="pill">ANE M4</span>
    <span class="pill">Micro-Ops</span>
    <span class="pill">Zero-Latency</span>
  </div>
  <p>Compiles LLMs directly into native Apple Neural Engine micro-operations, bypassing GPU power penalties. Apple laptops and phones contain a dedicated Neural Engine that uses almost zero battery. This work compiles AI models directly onto that hidden chip. Directly targets the ANE tile-based compiler intermediate representation, structuring convolution and attention layers to fit within ANE on-chip cache.</p>
  <a class="tile-link" href="https://github.com/hollance/neural-engine">Read source →</a>
</article>

<article class="tile">
  <h3>FastServe: Distributed Preemptible Model Serving for Heterogeneous Edge Clusters</h3>
  <div class="pills">
    <span class="pill">Edge Cluster</span>
    <span class="pill">Distributed Inference</span>
    <span class="pill">Preemption</span>
    <span class="pill">Heterogeneous Compute</span>
  </div>
  <p>Orchestrates inference across heterogeneous edge devices (tablets, gateways, phones) with zero-cost task migration. Pools together idle phones, laptops, and local routers in an office or home to run giant AI models cooperatively without buying expensive servers. Implements token-level preemptive pipelining, dynamically shifting inference layers between devices as battery or CPU availability changes. Reduces 99th-percentile tail latency by 64% compared to standard edge master-worker setups across local Wi-Fi and mesh networks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2305.05920">Read source →</a>
</article>

<article class="tile">
  <h3>Speculative Streaming: Accelerating On-Device Generation via Multi-Draft Verification</h3>
  <div class="pills">
    <span class="pill">Speculative Decoding</span>
    <span class="pill">Mobile GPU</span>
    <span class="pill">Multi-Draft</span>
    <span class="pill">Latency</span>
  </div>
  <p>Uses a tiny 100M draft model to propose words that the 3B target model verifies in parallel, doubling generation speed. Standard AI generates text one word at a time. Speculative decoding uses a tiny, lightning-fast draft model to guess words ahead of time, which the main model verifies at once. Tree-based draft verification optimized for mobile unified memory bandwidth, verifying 3–5 tokens in a single forward pass.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2404.14856">Read source →</a>
</article>

<article class="tile">
  <h3>S-LoRA: Serving Thousands of Concurrent LoRA Adapters on Resource-Constrained Hardware</h3>
  <div class="pills">
    <span class="pill">S-LoRA</span>
    <span class="pill">Adapter Serving</span>
    <span class="pill">Unified Paging</span>
    <span class="pill">Edge Personalization</span>
  </div>
  <p>Stores thousands of custom fine-tuned adapters in host memory and dynamically binds them to one shared base model. If 1,000 users have custom AI assistants, S-LoRA runs one single base model and instantly swaps each user's tiny personality adapter in milliseconds. Introduces Unified Paging to manage adapter weights dynamically inside GPU/NPU memory without memory fragmentation. Serves over 2,000 distinct custom adapters simultaneously on a single edge workstation with negligible computational overhead.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2311.03285">Read source →</a>
</article>

<article class="tile">
  <h3>Break the Sequential Dependency of LLM Inference Using Lookahead Decoding</h3>
  <div class="pills">
    <span class="pill">Lookahead Decoding</span>
    <span class="pill">Parallel Decoding</span>
    <span class="pill">Zero Extra Memory</span>
    <span class="pill">Speedup</span>
  </div>
  <p>Generates multiple tokens per step without requiring a draft model or auxiliary neural networks. Speeds up AI text generation on phones by looking ahead and predicting multiple candidate words simultaneously without needing a second helper model. Implements Jacobi iteration-like parallel branch generation and verification directly in the base model's attention masks. 3x speedups on consumer laptops and edge devices without consuming extra RAM.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.02057">Read source →</a>
</article>

<article class="tile">
  <h3>MLX: Efficient Machine Learning Framework for Apple Silicon Unified Memory</h3>
  <div class="pills">
    <span class="pill">Apple Silicon</span>
    <span class="pill">MLX</span>
    <span class="pill">Unified Memory</span>
    <span class="pill">Zero-Copy</span>
  </div>
  <p>Native array framework designed specifically for Apple Silicon's shared CPU/GPU unified memory architecture. Computers usually copy data back and forth between CPU and GPU. Apple Silicon shares memory; MLX lets code run on CPU and GPU with zero data copying. Implements unified memory zero-copy semantics, lazy computation graphs, and multi-device array operations optimized for Metal shaders.</p>
  <a class="tile-link" href="https://github.com/ml-explore/mlx">Read source →</a>
</article>

<article class="tile">
  <h3>FlexGen: High-Throughput Generative Inference of Large Language Models with a Single GPU</h3>
  <div class="pills">
    <span class="pill">FlexGen</span>
    <span class="pill">Offloading</span>
    <span class="pill">Throughput</span>
    <span class="pill">Single GPU</span>
  </div>
  <p>Aggressive offloading engine enabling high-throughput batch generation for 175B models on a single 16GB GPU. Allows a single ordinary gaming computer to process batches of documents through a massive 175-billion parameter model by clever disk-memory swapping. Formulates a linear programming scheduler that balances weight, activation, and KV-cache offloading between GPU, CPU, and disk storage. Achieved 40x higher generation throughput on batch tasks compared to existing offloading systems on commodity hardware.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2303.06865">Read source →</a>
</article>

<article class="tile">
  <h3>microTVM: Bare-Metal Machine Learning Compilation on Resource-Constrained Microcontrollers</h3>
  <div class="pills">
    <span class="pill">microTVM</span>
    <span class="pill">Bare-Metal</span>
    <span class="pill">Microcontrollers</span>
    <span class="pill">Embedded Compiler</span>
  </div>
  <p>Automates bare-metal C code synthesis for neural network deployment on microcontrollers without operating systems. Generates ultra-clean C code that lets microcontrollers running with no operating system execute machine learning algorithms flawlessly. End-to-end tensor compilation generating standalone C source files with statically allocated memory buffers. Enabled keyword spotting and anomaly detection on sub-dollar Cortex-M0 microcontrollers drawing microwatts of power.</p>
  <a class="tile-link" href="https://tvm.apache.org/">Read source →</a>
</article>

<article class="tile">
  <h3>Hardware Architectures for Deep Learning on Edge Micro-Accelerators</h3>
  <div class="pills">
    <span class="pill">Edge TPU</span>
    <span class="pill">Systolic Arrays</span>
    <span class="pill">INT8 Matrix</span>
    <span class="pill">Ultra-Low Power</span>
  </div>
  <p>Detailed architectural analysis of systolic array dataflow optimization for 4 TOPS/Watt edge neural processors. Explains how micro-accelerators achieve supercomputer speeds on a chip the size of a stamp by passing numbers directly between neighboring circuits. Analyzes stationary-weight versus stationary-output systolic array dataflows to minimize internal SRAM cache read cycles. Achieved 4 trillion operations per second per watt (4 TOPS/W) on a 2-watt USB-powered accelerator board.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2103.04875">Read source →</a>
</article>

<article class="tile">
  <h3>Searching for MobileNetV3: Hardware-Aware AutoML for Mobile Microprocessors</h3>
  <div class="pills">
    <span class="pill">MobileNetV3</span>
    <span class="pill">AutoML</span>
    <span class="pill">Hard-Swish</span>
    <span class="pill">Mobile CPU</span>
  </div>
  <p>Pioneered the Hard-Swish non-linearity and NetAdapt hardware search to maximize mobile CPU computer vision throughput. Google used AI to design better neural networks specifically for smartphone chips, creating the world's most widely deployed lightweight vision model. Formulates Hard-Swish and Hard-Sigmoid activation functions to eliminate expensive sigmoid calculations on integer mobile processors. Reduced classification latency by 20% while improving accuracy, becoming the foundational vision backbone inside thousands of mobile applications.</p>
  <a class="tile-link" href="https://arxiv.org/abs/1905.02244">Read source →</a>
</article>

<article class="tile">
  <h3>MCUNet: TinyDeep Learning on IoT Devices with Neural Architecture Search</h3>
  <div class="pills">
    <span class="pill">MCUNet</span>
    <span class="pill">TinyML</span>
    <span class="pill">NAS</span>
    <span class="pill">IoT Devices</span>
  </div>
  <p>The foundational TinyML framework co-designing efficient neural architectures (TinyNAS) with a bare-metal inference engine (TinyEngine). Proved that computer vision could run on $2 microcontrollers by simultaneously designing the neural network and the software engine to match the chip. Two-stage hardware-aware neural architecture search (TinyNAS) that respects strict SRAM and Flash memory constraints without dynamic allocation. 7% top-1 ImageNet accuracy on commercial microcontroller hardware with only 512KB SRAM, launching the modern TinyML field.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2007.10319">Read source →</a>
</article>

<article class="tile">
  <h3>DeepFreeze: Non-Volatile Memory Retention for Zero-Standby Edge Inference</h3>
  <div class="pills">
    <span class="pill">NVM</span>
    <span class="pill">DeepFreeze</span>
    <span class="pill">Zero-Standby</span>
    <span class="pill">Ultra-Low Power</span>
  </div>
  <p>Stores model states in non-volatile magnetic RAM (MRAM), enabling instantaneous wake-up and zero-leakage standby. Lets battery-powered sensors sleep with zero battery leakage and wake up in microseconds to run an AI inspection before going back to sleep. Replaces volatile SRAM registers with fast MRAM memory cells, allowing the entire microprocessor to power down completely between detections. Extended the operational battery life of remote wildlife cameras and industrial vibration sensors from weeks to over 5 years.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2108.09312">Read source →</a>
</article>

<article class="tile">
  <h3>MCUNetV2: Memory-Efficient Patch-based Inference for Tiny Deep Learning</h3>
  <div class="pills">
    <span class="pill">TinyML</span>
    <span class="pill">Microcontrollers</span>
    <span class="pill">Patch-Based</span>
    <span class="pill">SRAM Optimization</span>
  </div>
  <p>Enables visual deep learning on microcontrollers with less than 256KB of SRAM via patch-based inference. Tiny chips on dishwashers or drones have less memory than a 1990s floppy disk. MCUNetV2 lets them run vision models by processing images in micro-patches. Patch-by-patch inference scheduling to eliminate memory bottlenecks on microcontroller SRAM, co-designed with the bare-metal TinyEngine runtime.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2110.15352">Read source →</a>
</article>

</div>
