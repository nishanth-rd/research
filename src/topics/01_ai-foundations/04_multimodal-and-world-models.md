# Multimodal & Diffusion Systems

Native vision, audio, video generation, and diffusion transformers bridging perception and generation.

<div class="tile-grid">

<article class="tile">
  <h3>Step-Video-T2V: Technical Report on High-Fidelity DiT Video Generation</h3>
  <div class="pills">
    <span class="pill">Video Generation</span>
    <span class="pill">Diffusion Transformer</span>
    <span class="pill">DiT</span>
    <span class="pill">Physical Dynamics</span>
  </div>
  <p>A 30-billion parameter Diffusion Transformer generating photorealistic 1080p video with accurate physical object dynamics. An open-weights video generation model that creates movie-quality video clips from text descriptions, accurately rendering gravity, light reflection, and motion. Employs 3D Spatio-Temporal Diffusion Transformers (DiT) with deep bilingual text comprehension and frame-level optical flow consistency. Generates continuous 204-frame 1080p clips with superior temporal stability, setting a benchmark for open generative video tools.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2502.10248">Read source →</a>
</article>

<article class="tile">
  <h3>Gemma: Open Models Based on Gemini Research and Technology</h3>
  <div class="pills">
    <span class="pill">Gemma</span>
    <span class="pill">Open Weights</span>
    <span class="pill">Gemini Architecture</span>
    <span class="pill">RoPE</span>
  </div>
  <p>Google's open-weights model family built from the same research and architecture powering Gemini. Google released lightweight 2B and 7B parameter open models built with the same architecture and safety training used in its Gemini models. Employs multi-query attention, GeGLU activations, and normalizer scaling with RoPE positional embeddings trained on 6 trillion tokens. Surpassed contemporary open models in its size class on academic benchmarks, accelerating local research on commodity workstations.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2403.08295">Read source →</a>
</article>

<article class="tile">
  <h3>InternLM-XComposer-2.5: A Versatile Large Vision-Language Model for Long-Form Composition</h3>
  <div class="pills">
    <span class="pill">Vision-Language</span>
    <span class="pill">Article Synthesis</span>
    <span class="pill">High Resolution</span>
    <span class="pill">Multi-Image</span>
  </div>
  <p>Composes long-form illustrated research articles and slide decks with pixel-grounded multi-image comprehension. Lets AI read hundreds of images, screenshots, and chart figures and automatically write complete, illustrated research reports with embedded visual references. Introduces dynamic partial image cropping and token-efficient visual pooling that compresses multi-image inputs by 75%. Ranked #1 on multiple public multimodal benchmarks including DocVQA, ChartQA, and Infographic understanding.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2407.03320">Read source →</a>
</article>

<article class="tile">
  <h3>InternVL 2.5: Scaling Open-Source Multimodal Models to Frontier Visual Intelligence</h3>
  <div class="pills">
    <span class="pill">InternVL</span>
    <span class="pill">Multimodal</span>
    <span class="pill">Visual Perception</span>
    <span class="pill">Open Weights</span>
  </div>
  <p>Scales vision-language foundation models across 1B to 78B parameters, achieving parity with leading commercial VLMs. The premier open-source vision model family capable of reading complex technical blueprints, medical scans, and UI layouts as fluently as text. Unifies high-resolution dynamic tile decomposition with dense LLM backbones, pre-trained on multi-terabyte visual instruction corpora. Outperforms rival open multimodal models across OCR, document comprehension, and spatial localization benchmarks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2412.05271">Read source →</a>
</article>

<article class="tile">
  <h3>Mixtral of Experts: Open-Weights Sparse Mixture-of-Experts</h3>
  <div class="pills">
    <span class="pill">Mixtral</span>
    <span class="pill">Sparse MoE</span>
    <span class="pill">Open Weights</span>
    <span class="pill">Inference Speed</span>
  </div>
  <p>Revived Sparse Mixture-of-Experts for modern open weights, matching 70B model benchmarks while using only 13B active parameters. Instead of using all 47 billion parameters for every word, Mixtral routes each word to the top 2 specialized experts, running 3x faster than traditional models. Modern open implementation of a decoder-only Sparse Mixture-of-Experts network with top-2 token routing across 8 feedforward expert networks. Matched or exceeded LLaMA-2 70B on code, mathematics, and multilingual benchmarks while executing with 3x higher inference throughput.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.04088">Read source →</a>
</article>

<article class="tile">
  <h3>Visual Instruction Tuning (LLaVA)</h3>
  <div class="pills">
    <span class="pill">LLaVA</span>
    <span class="pill">Multimodal</span>
    <span class="pill">Visual Instruction</span>
    <span class="pill">Open Source</span>
  </div>
  <p>Connected visual encoders to language models using GPT-4-generated visual instruction tuning data. Combined a computer vision model with an open language model so that the AI can look at photos and carry on fluid, intelligent conversations about them. Bridges a frozen CLIP ViT-L/14 visual encoder to a LLaMA language model via a simple linear projection matrix, trained on synthesized visual instruction dialogues. 1% relative score compared to GPT-4 on multimodal benchmarks, launching the modern open-source vision-language revolution.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2304.08485">Read source →</a>
</article>

<article class="tile">
  <h3>High-Resolution Image Synthesis with Latent Diffusion Models (Stable Diffusion)</h3>
  <div class="pills">
    <span class="pill">Latent Diffusion</span>
    <span class="pill">Stable Diffusion</span>
    <span class="pill">Computer Vision</span>
    <span class="pill">Generative AI</span>
  </div>
  <p>Moved diffusion models into low-dimensional latent space, enabling photorealistic image generation on consumer desktop GPUs. Earlier image generation models required expensive server clusters; Stable Diffusion works in a compressed 'latent' mathematical space, letting anyone generate artwork on home laptops. Separated perceptual compression (via a pre-trained Autoencoder) from semantic generative modeling (via cross-attention U-Net diffusion). Achieved state-of-the-art visual FID scores while slashing computational requirements by up to 10x, democratizing open generative computer vision.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2112.10752">Read source →</a>
</article>

<article class="tile">
  <h3>Robust Speech Recognition via Large-Scale Weak Supervision (Whisper)</h3>
  <div class="pills">
    <span class="pill">Whisper</span>
    <span class="pill">Speech Recognition</span>
    <span class="pill">Audio Transcription</span>
    <span class="pill">Weak Supervision</span>
  </div>
  <p>Trained on 680,000 hours of multilingual web audio, achieving human-level speech recognition and translation. Replaced fragile speech recognition software with a massive open-source model that transcribes spoken language across 99 languages, even with heavy accents and background noise. Standard encoder-decoder transformer trained on 680,000 hours of diverse audio under weak supervision, performing voice activity detection, timestamping, and translation. Matched human accuracy without dataset fine-tuning, becoming the open standard audio transcription engine used globally across applications.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2212.04356">Read source →</a>
</article>

</div>
