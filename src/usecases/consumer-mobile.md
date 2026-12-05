# AI, ML & EdgeAI Use Cases — consumer-mobile

<Badge type="tip" text="2 entries" />

## Zero-Server Browser EdgeAI via WebGPU (WebLLM & ONNX Web)

<Badge type="tip" text="2026" /> <Badge type="info" text="consumer-mobile" /> <Badge type="warning" text="Client Browser WebGPU (Zero Server)" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="industry dev attention" />

**Authors:** Adopted by: Web App Builders, Privacy-First SaaS Teams  
**Area:** edge-on-device  
**Tags:** `WebGPU` `WebLLM` `Zero-Backend` `Client-Side ML`  
**Link:** [https://github.com/mlc-ai/web-llm](https://github.com/mlc-ai/web-llm)

Web applications compile quantized LLMs, embeddings, and Whisper transcription directly into browser WebGPU shaders so user documents never leave the tab.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Users open a web app and run local document Q&A, translation, or audio transcription using their own laptop GPU inside the browser.
- ML & EdgeAI Architecture: Compiles 4-bit quantized models into WebAssembly + WebGPU compute kernels via MLC WebLLM and ONNX Runtime Web.
- Active Adoption & Impact: Eliminates per-user GPU server bills for developer tools, note apps, and client-side privacy workflows.

**Core Objective**

- Run quantized neural inference natively inside standard web browsers without backend GPU servers.
- Deliver zero-egress client-side document analysis, embeddings, and audio transcription.

**Key Outcomes**

- WebGPU compute shaders achieve near-native laptop GPU token speeds directly inside Chrome/Edge/Safari tabs.
- IndexedDB/Cache API persistence eliminates repeated model downloads after first load.

**Future Scope**

- Standardized browser built-in AI APIs paired with WebNN hardware NPU acceleration.
- Hybrid client-first / cloud-fallback progressive web architectures.

**Important Concepts**

- WebGPU compute pipelines, WGSL shader generation, and WASM control loops.
- Client-side model weight caching and 4-bit memory footprint budgeting.

**Why Read & Learn**

- Demonstrates zero-marginal-cost AI SaaS architecture using client hardware.
- Key skill for modern web and privacy-focused product builders.

**Architecture Flow**

```text
[Browser Tab + IndexedDB Weight Cache]
           │
           ▼
[WebAssembly Runtime + Tokenizer]
           │
           ▼
[WebGPU Compute Shaders (Client GPU)]
           │
           ▼
[100% Local Tab Output (Zero Server Egress)]
```

**Industry Citations**

- [Running AI Models Client-Side in the Browser with WebGPU and WebAssembly](https://developer.chrome.com/blog) — *Google Chrome for Developers Blog*
- [Accelerating Browser Inference with ONNX Runtime Web and WebGPU](https://onnxruntime.ai/docs/tutorials/web/) — *Microsoft Open Source / ONNX Blog*

:::

## Real-Time Neural Speech Enhancement & Live Translation on Wearables

<Badge type="tip" text="2026" /> <Badge type="info" text="consumer-mobile" /> <Badge type="warning" text="Ultra-Low-Power Wearable DSP / MCU" /> <Badge type="info" text="industry dev attention" />

**Authors:** Adopted by: Audio Hardware Engineers, Hearables & AR Teams  
**Area:** edge-on-device  
**Tags:** `Audio EdgeAI` `Wearables` `Sub-10ms DSP` `Whisper`  
**Link:** [https://github.com/pytorch/executorch](https://github.com/pytorch/executorch)

Earbuds, hearing aids, and smart glasses execute tiny neural denoising and streaming speech models locally in under 10 milliseconds.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Isolating a single speaker's voice in a loud restaurant cannot wait for cloud round-trips; tiny neural audio models run continuously on milli-watt wearable DSPs.
- ML & EdgeAI Architecture: Quantized streaming conv-recurrent networks and compact speech encoders deployed via ExecuTorch and microcontroller NPU toolchains.
- Active Adoption & Impact: Powers mainstream active voice isolation, clinical hearing assistance, and offline live captions across consumer audio devices.

**Core Objective**

- Separate target speech from background noise and perform live speech translation within sub-10ms audio frame budgets.
- Operate continuously within milliwatt wearable battery and DSP SRAM constraints.

**Key Outcomes**

- Causal streaming neural audio filters suppress complex non-stationary noise without perceptible audio lag.
- Enables always-on wake-word and hearing enhancement without wireless radio drain.

**Future Scope**

- Target-speaker extraction conditioned on user voice enrollment or gaze cues in AR glasses.
- Ultra-low-bit neuromorphic audio co-processors.

**Important Concepts**

- Causal STFT / time-domain conv-recurrent filtering under strict lookahead latency caps.
- Fixed-point INT8/INT16 DSP execution with static ring buffers.

**Why Read & Learn**

- Highlights causal streaming constraints where future context frames cannot be used.
- Vital pattern for audio, hearables, and AR hardware teams.

**Architecture Flow**

```text
[Dual Wearable Microphones (PCM Frames)]
           │
           ▼
[Causal Frame Buffer (<10ms Lookahead)]
           │
           ▼
[Milliwatt DSP Quantized Denoiser / VAD]
           │
           ▼
[Enhanced Audio Out / Local Streaming ASR]
```

**Industry Citations**

- [Personalized Speech Enhancement and On-Device Audio Processing Research](https://machinelearning.apple.com/research) — *Apple Machine Learning Research*
- [Google Research: Real-Time On-Device Speech Enhancement and Sound Separation](https://research.google/blog/) — *Google Research Blog*

:::

