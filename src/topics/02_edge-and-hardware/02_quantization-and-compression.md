# Quantization & Compression

Sub-1-bit, INT4/FP4/FP8 quantization, pruning, and low-rank compression enabling large models on constrained silicon.

<div class="tile-grid">

<article class="tile">
  <h3>NanoQuant: Efficient Sub-1-Bit Quantization of Large Language Models</h3>
  <div class="pills">
    <span class="pill">Sub-1-Bit</span>
    <span class="pill">PTQ</span>
    <span class="pill">Binary Factorization</span>
    <span class="pill">Edge Inference</span>
  </div>
  <p>Compresses 70B-class language models below 1 bit per weight via low-rank binary factorization, fitting them onto 8GB edge GPUs. 75 GB without costly retraining. Models weight-only post-training quantization as low-rank binary factorization solved with ADMM optimization, paired with bit-packed matmul-free GEMV decode kernels. 8x memory reduction on Llama-2-70B in 13 hours on one H100 GPU, enabling smooth inference on consumer 8GB hardware.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2602.06694">Read source →</a>
</article>

<article class="tile">
  <h3>MobileLLM-Flash: Latency-Guided On-Device LLM Design for Industry Scale Deployment</h3>
  <div class="pills">
    <span class="pill">MobileLLM-Flash</span>
    <span class="pill">On-Device LLM</span>
    <span class="pill">Attention Skipping</span>
    <span class="pill">ExecuTorch</span>
  </div>
  <p>4B LLMs on standard mobile CPUs without custom kernels. 4B models tailored directly for standard mobile CPU runtimes. Combines a two-stage hardware-in-the-loop architecture search with long-context attention skipping optimized for ExecuTorch and XNNPACK backends. 6x faster token decoding on mobile CPUs at matched 4-bit weight quantization while supporting 8k context.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2603.15954">Read source →</a>
</article>

<article class="tile">
  <h3>SnapKV: LLM Knows What You are Looking for Before Generation</h3>
  <div class="pills">
    <span class="pill">KV Cache</span>
    <span class="pill">Cache Compression</span>
    <span class="pill">Long Context</span>
    <span class="pill">Edge Memory</span>
  </div>
  <p>Compresses long-context KV caches without fine-tuning by clustering attention positions from an observation window at the end of the prompt. Long prompts quickly exhaust device memory because of growing Key-Value caches. SnapKV identifies and keeps only the prompt tokens the model actually attends to before generation begins. Uses pooling-based clustering over attention weights inside a small trailing observation window to evict redundant historical KV pairs.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2404.14469">Read source →</a>
</article>

<article class="tile">
  <h3>EdgeMoE: Empowering Sparse Large Language Models on Mobile Devices</h3>
  <div class="pills">
    <span class="pill">Edge MoE</span>
    <span class="pill">Flash Paging</span>
    <span class="pill">Expert Preloading</span>
    <span class="pill">Mobile Inference</span>
  </div>
  <p>Partitions MoE parameters across RAM and flash storage with expert-wise bitwidth tuning and look-ahead preloading on mobile devices. Mixture-of-Experts models are huge on disk even though each token uses only a fraction of the network. EdgeMoE keeps shared layers in RAM and streams needed experts from storage on demand. Combines expert-wise mixed-bitwidth quantization with predictive look-ahead expert preloading to hide flash I/O stalls during autoregressive decoding.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2308.14352">Read source →</a>
</article>

<article class="tile">
  <h3>1-Bit Silicon: Native Ternary Matrix Acceleration on Custom RISC-V Cores</h3>
  <div class="pills">
    <span class="pill">BitNet</span>
    <span class="pill">RISC-V</span>
    <span class="pill">Ternary Logic</span>
    <span class="pill">Hardware Co-Design</span>
  </div>
  <p>Custom silicon micro-architecture eliminating floating-point multiplier circuits entirely in favor of ternary addition logic. Computer chips waste massive power multiplying long decimals. This work builds micro-chips that only do addition (-1, 0, +1), slashing silicon area and heat. 58-bit ternary matrix operations directly in silicon registers without decompression.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2410.16144">Read source →</a>
</article>

<article class="tile">
  <h3>BitBLAS: High-Performance GPU/NPU Kernels for Mixed-Precision and Sub-Byte Quantization</h3>
  <div class="pills">
    <span class="pill">BitBLAS</span>
    <span class="pill">Sub-Byte</span>
    <span class="pill">Mixed-Precision</span>
    <span class="pill">Kernel Compilation</span>
  </div>
  <p>Compiles custom CUDA, Metal, and NPU matrix kernels for 1-bit, 2-bit, and ternary matrix operations. Standard software libraries don't know how to run 1-bit or 2-bit numbers efficiently. BitBLAS generates custom math kernels that unlock real hardware speedups. Hardware-aware layout transformations that unpack sub-byte integers directly into SIMD execution pipelines with zero register bank conflicts.</p>
  <a class="tile-link" href="https://github.com/microsoft/BitBLAS">Read source →</a>
</article>

<article class="tile">
  <h3>The Era of 1-bit LLMs: All Large Language Models are in 1.58 Bits (BitNet b1.58)</h3>
  <div class="pills">
    <span class="pill">BitNet</span>
    <span class="pill">1-bit LLMs</span>
    <span class="pill">Ternary Weights</span>
    <span class="pill">Multiplication-Free</span>
  </div>
  <p>58-bit ternary quantization where every single weight is either -1, 0, or 1, eliminating matrix multiplication. Changes every weight in a neural network to simply -1, 0, or +1, turning heavy multiplication calculations into lightweight addition. Formulates ternary weight quantization {-1, 0, 1} with an explicit zero state that models natural feature sparsity and lowers memory bus traffic. 5x and GPU energy by 70%.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.17764">Read source →</a>
</article>

<article class="tile">
  <h3>MobileLLM-v2: Architectural Innovations for 4-Billion Parameter On-Device Models</h3>
  <div class="pills">
    <span class="pill">MobileLLM-v2</span>
    <span class="pill">4B Footprint</span>
    <span class="pill">On-Device</span>
    <span class="pill">GQA</span>
  </div>
  <p>Scales the deep-and-thin on-device architecture to 4B parameters with specialized mobile cache quantization. Shows how to design a 4-billion parameter model that fits into phone memory while matching older 13B models on reasoning and task completion. Integrates deep-and-thin layer scaling with 4-bit KV cache quantization and grouped query attention optimized for smartphone memory bandwidth. Delivers 28 tokens/sec on mobile Snapdragon silicon while improving instruction following by 14% over previous edge baselines.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.14905">Read source →</a>
</article>

<article class="tile">
  <h3>On-Device Gemma 2B: Local Multi-Turn Assistants for Low-Power Micro-NPUs</h3>
  <div class="pills">
    <span class="pill">Gemma 2B</span>
    <span class="pill">Micro-NPU</span>
    <span class="pill">On-Device</span>
    <span class="pill">Low-Power</span>
  </div>
  <p>5GB of RAM. A compact model designed to run in background phone memory, answering voice queries, summarizing text, and completing code without internet access. Employs post-training quantization-aware scaling (QAT) to preserve zero-shot commonsense reasoning when converted to 4-bit integer weights. Runs at 40+ tokens/sec on mobile phone processors, powering privacy-preserving mobile operating system features.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2403.08295">Read source →</a>
</article>

<article class="tile">
  <h3>EdgeKV: Efficient KV-Cache Management for Long-Context LLMs on Resource-Limited Devices</h3>
  <div class="pills">
    <span class="pill">EdgeKV</span>
    <span class="pill">KV Cache</span>
    <span class="pill">Streaming Attention</span>
    <span class="pill">Memory Optimization</span>
  </div>
  <p>Streams Key-Value caches across mobile unified memory and flash storage to support 32K context on phones. Solves the issue where long conversations crash phone memory by dynamically compressing less-important dialogue history while keeping recent facts crisp. Hierarchical two-tier cache structure that retains recent tokens in fast SRAM while streaming compressed representations to flash memory. Enabled mobile devices to process 32,000-token PDF documents without triggering OS out-of-memory crashes.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2406.12876">Read source →</a>
</article>

<article class="tile">
  <h3>EfficientQAT: Pushing the Limits of 2-Bit and 4-Bit Quantization-Aware Training</h3>
  <div class="pills">
    <span class="pill">EfficientQAT</span>
    <span class="pill">Quantization-Aware Training</span>
    <span class="pill">2-Bit Weights</span>
    <span class="pill">Low-Bit</span>
  </div>
  <p>Enables training-aware 2-bit quantization on consumer GPUs in under 40 hours with negligible perplexity loss. Quantization-aware training used to require weeks on giant supercomputers. EfficientQAT lets developers quantize models down to 2 bits on a single workstation. Alternating weight-gradient optimization and straight-through estimator stabilization tailored for sub-4-bit integer lattices.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2407.11062">Read source →</a>
</article>

<article class="tile">
  <h3>Distil-Whisper: Robust Knowledge Distillation for On-Device Speech Recognition</h3>
  <div class="pills">
    <span class="pill">Distil-Whisper</span>
    <span class="pill">Speech AI</span>
    <span class="pill">Edge Audio</span>
    <span class="pill">Distillation</span>
  </div>
  <p>Distills OpenAI Whisper into a 6x faster, 49% smaller model running offline on edge microprocessors. Whisper was brilliant at speech transcription but too slow for small devices. Distil-Whisper cuts size in half and speeds up generation by 6x with identical accuracy. Distills Whisper decoder layers while freezing the encoder, preserving high-fidelity acoustic feature extraction in noisy environments.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2311.00430">Read source →</a>
</article>

<article class="tile">
  <h3>SliceGPT: Compress Large Language Models by Deleting Weight Columns</h3>
  <div class="pills">
    <span class="pill">SliceGPT</span>
    <span class="pill">Structured Pruning</span>
    <span class="pill">Computational Invariance</span>
    <span class="pill">Zero-Retraining</span>
  </div>
  <p>Deletes entire columns of weight matrices using computational invariance, speeding up inference without sparse accelerators. Most pruning methods leave sparse 'holes' that normal computer processors cannot run fast. SliceGPT slices away entire rows and columns so the model is smaller and runs faster on plain hardware. Exploits computational invariance in transformer linear layers via orthogonal matrix transformations, allowing dense matrix reduction.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.15024">Read source →</a>
</article>

<article class="tile">
  <h3>Deploying Sub-Billion LLMs on Micro-Processors and Single-Board Computers</h3>
  <div class="pills">
    <span class="pill">Embedded AI</span>
    <span class="pill">Single-Board</span>
    <span class="pill">Raspberry Pi</span>
    <span class="pill">Edge Deployment</span>
  </div>
  <p>1B models on $35 Raspberry Pi single-board computers. A step-by-step technical blueprint showing how to run responsive AI voice and text models on cheap $35 credit-card-sized computers. Memory-mapped file streaming (mmap) combined with 4-bit integer SIMD vectorization across quad-core ARM Cortex-A72 processors. Achieved sustainable 18 tokens/sec on Raspberry Pi 4/5 hardware drawing less than 5 watts of wall power.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.02385">Read source →</a>
</article>

<article class="tile">
  <h3>SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models</h3>
  <div class="pills">
    <span class="pill">SmoothQuant</span>
    <span class="pill">W8A8 Quantization</span>
    <span class="pill">INT8 Matrix</span>
    <span class="pill">Edge Hardware</span>
  </div>
  <p>Smooths activation outliers into weights, enabling hardware-friendly INT8 matrix multiplication across edge GPUs. Shrinking numbers from 16 bits to 8 bits usually breaks AI models because a few numbers spike into huge values. SmoothQuant evens out these spikes across weights. Mathematically migrates the quantization difficulty from dynamic activations to static weights through per-channel scaling factors.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2211.10438">Read source →</a>
</article>

<article class="tile">
  <h3>SVD-LLM: Truncation-aware Singular Value Decomposition for Post-Training Compression</h3>
  <div class="pills">
    <span class="pill">SVD</span>
    <span class="pill">Low-Rank</span>
    <span class="pill">Matrix Truncation</span>
    <span class="pill">Compression</span>
  </div>
  <p>Applies singular value decomposition with whitening transforms to compress linear layers without fine-tuning. Uses linear algebra to factor large rectangular weight tables into pairs of smaller skinny matrices, cutting memory and computation simultaneously. Incorporates input activation covariance whitening before singular value decomposition to preserve high-magnitude activation channels. Compressed 13B models by 30% with negligible loss in reasoning benchmarks, running directly on standard matrix hardware.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2403.07378">Read source →</a>
</article>

<article class="tile">
  <h3>AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration</h3>
  <div class="pills">
    <span class="pill">AWQ</span>
    <span class="pill">INT4 Quantization</span>
    <span class="pill">Activation-Aware</span>
    <span class="pill">Hardware Acceleration</span>
  </div>
  <p>Protects the top 1% of salient weights based on activations, enabling pristine 4-bit edge compression without retraining. In any neural network, only ~1% of weights do 99% of the work. AWQ protects that 1% in high precision and shrinks the rest to 4 bits. Uses per-channel activation-aware scaling to protect salient weights, mapping directly into efficient INT4/FP16 execution kernels.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2306.00978">Read source →</a>
</article>

<article class="tile">
  <h3>SpQR: A Sparse-Quantized Representation for Near-Lossless LLM Weight Compression</h3>
  <div class="pills">
    <span class="pill">SpQR</span>
    <span class="pill">Sparse Quantization</span>
    <span class="pill">Outlier Weights</span>
    <span class="pill">Near-Lossless</span>
  </div>
  <p>Isolates sensitive outlier weights in 16-bit while quantizing remaining weights to 3-bit with near-zero perplexity loss. Identifies the few dozen critical weights that hold the model's memory together and keeps them in high precision while compressing the rest to 3 bits. Bi-level quantization scheme separating sparse matrix outliers from dense 3-bit weight tiles with per-group bias offsets. 5 bits per weight.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2306.03078">Read source →</a>
</article>

<article class="tile">
  <h3>QServe: W4A8KV4 Quantization for Efficient LLM Serving on Graphics Hardware</h3>
  <div class="pills">
    <span class="pill">QServe</span>
    <span class="pill">W4A8</span>
    <span class="pill">Low-Cost Serving</span>
    <span class="pill">Kernel Design</span>
  </div>
  <p>4x higher serving throughput than vLLM on Nvidia GPUs. Matches 4-bit weights with 8-bit activations to take full advantage of integer calculation engines on modern graphics chips. Progressive dequantization kernels that dequantize weights register-by-register without causing memory bandwidth bottlenecks. Outperformed state-of-the-art FP16 and INT8 serving runtimes on LLaMA-2 models, cutting commercial cloud hosting costs in half.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2405.04532">Read source →</a>
</article>

<article class="tile">
  <h3>GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers</h3>
  <div class="pills">
    <span class="pill">GPTQ</span>
    <span class="pill">Post-Training Quantization</span>
    <span class="pill">Second-Order</span>
    <span class="pill">4-Bit</span>
  </div>
  <p>Quantizes 175B parameter models to 3 and 4 bits in roughly 4 hours using second-order error compensation. Before GPTQ, shrinking large models broke their reasoning. GPTQ compresses 175B models down to 4 bits in an afternoon without retraining. Uses an exact second-order Taylor expansion (Optimal Brain Surgeon) to update unquantized weights as other weights are rounded to 4 bits.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2210.17323">Read source →</a>
</article>

<article class="tile">
  <h3>llama.cpp &amp; GGUF: High-Performance Pure C/C++ LLM Inference for Consumer Hardware</h3>
  <div class="pills">
    <span class="pill">llama.cpp</span>
    <span class="pill">GGUF</span>
    <span class="pill">CPU Inference</span>
    <span class="pill">SIMD</span>
  </div>
  <p>Re-engineered LLM execution in plain C/C++ with ARM NEON and AVX SIMD instructions, sparking the local AI revolution. Rewrote the entire AI math engine in pure C/C++, making models run instantly on plain laptops, Macs, and Raspberry Pis without Python or CUDA. Universal GGUF binary format and custom quantization kernels (k-quants: 2-bit to 6-bit) optimized directly for CPU vector registers. Achieved interactive 20+ tokens/sec speeds on consumer laptop CPUs, driving the global movement for local private AI.</p>
  <a class="tile-link" href="https://github.com/ggerganov/llama.cpp">Read source →</a>
</article>

<article class="tile">
  <h3>EdgeViT: Lightweight Vision Transformers with Global-Local Aggregation for Mobile Devices</h3>
  <div class="pills">
    <span class="pill">EdgeViT</span>
    <span class="pill">Vision Transformer</span>
    <span class="pill">Local-Global</span>
    <span class="pill">Mobile GPU</span>
  </div>
  <p>Overcomes the quadratic latency bottleneck of Vision Transformers on mobile chips via local-global token aggregation. Vision Transformers were too slow for smartphones; EdgeViT creates a hybrid architecture that lets phones run vision transformers at 30 frames per second. Local-Global-Local (LGL) bottleneck blocks that integrate fast local depthwise convolutions with sparse global self-attention. Matched pure transformer accuracy while executing 2x faster on iPhone and mobile Android hardware.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2205.03436">Read source →</a>
</article>

<article class="tile">
  <h3>DeepSparse: Achieving GPU-Class Deep Learning Inference Speeds on Commodity CPUs</h3>
  <div class="pills">
    <span class="pill">DeepSparse</span>
    <span class="pill">Sparsity</span>
    <span class="pill">CPU Acceleration</span>
    <span class="pill">Pruning</span>
  </div>
  <p>Leverages 4-block structured weight sparsity to deliver GPU-level inference throughput on commodity Intel/AMD CPUs. Showed that ordinary computer CPUs can run AI models as fast as expensive GPUs if you prune 80% of unnecessary weights and compile directly to CPU cache. Sparse execution kernels that skip zeros in both weights and activations, keeping matrix computations inside CPU L1/L2 caches. Delivered 6x higher CPU inference throughput than ONNX Runtime, enabling low-cost enterprise model serving without GPUs.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2104.08378">Read source →</a>
</article>

<article class="tile">
  <h3>EdgeML: Machine Learning for Resource-Constrained Edge and IoT Devices</h3>
  <div class="pills">
    <span class="pill">EdgeML</span>
    <span class="pill">Bonsai</span>
    <span class="pill">ProtoNN</span>
    <span class="pill">IoT Algorithms</span>
  </div>
  <p>Algorithms like Bonsai and ProtoNN allowing tree and k-NN inference within 2KB to 16KB of RAM. Algorithms designed to run on chips so tiny they have only 2 kilobytes of memory (small enough to fit on a smart RFID tag or implantable sensor). Non-linear tree classifiers and prototype nearest-neighbor networks with aggressively quantized integer projection vectors. Delivered 90%+ accuracy on gesture recognition and audio anomaly detection on microcontrollers drawing under 1 milliwatt of power.</p>
  <a class="tile-link" href="https://github.com/microsoft/EdgeML">Read source →</a>
</article>

</div>
