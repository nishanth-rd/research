# Consumer & Mobile

Real-world AI, ML, and EdgeAI deployments and industry case studies in consumer & mobile.

<div class="tile-grid">

<article class="tile">
  <h3>Zero-Server Browser EdgeAI via WebGPU (WebLLM &amp; ONNX Web)</h3>
  <div class="pills">
    <span class="pill">WebGPU</span>
    <span class="pill">WebLLM</span>
    <span class="pill">Zero-Backend</span>
    <span class="pill">Client-Side ML</span>
  </div>
  <p>Web applications compile quantized LLMs, embeddings, and Whisper transcription directly into browser WebGPU shaders so user documents never leave the tab. Users open a web app and run local document Q&amp;A, translation, or audio transcription using their own laptop GPU inside the browser. Compiles 4-bit quantized models into WebAssembly + WebGPU compute kernels via MLC WebLLM and ONNX Runtime Web. Eliminates per-user GPU server bills for developer tools, note apps, and client-side privacy workflows.</p>
  <a class="tile-link" href="https://github.com/mlc-ai/web-llm">Read source →</a>
</article>

<article class="tile">
  <h3>Real-Time Neural Speech Enhancement &amp; Live Translation on Wearables</h3>
  <div class="pills">
    <span class="pill">Audio EdgeAI</span>
    <span class="pill">Wearables</span>
    <span class="pill">Sub-10ms DSP</span>
    <span class="pill">Whisper</span>
  </div>
  <p>Earbuds, hearing aids, and smart glasses execute tiny neural denoising and streaming speech models locally in under 10 milliseconds. Isolating a single speaker's voice in a loud restaurant cannot wait for cloud round-trips; tiny neural audio models run continuously on milli-watt wearable DSPs. Quantized streaming conv-recurrent networks and compact speech encoders deployed via ExecuTorch and microcontroller NPU toolchains. Powers mainstream active voice isolation, clinical hearing assistance, and offline live captions across consumer audio devices.</p>
  <a class="tile-link" href="https://github.com/pytorch/executorch">Read source →</a>
</article>

</div>
