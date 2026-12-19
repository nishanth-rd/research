# Accelerators, NPUs & On-Device Capabilities

Edge NPUs, custom accelerators, processing-in-memory, and industry releases bringing new on-device AI capabilities live.

<div class="tile-grid">

<article class="tile">
  <h3>Mobile-Agent-v2: Mobile Device Operation via Visual-Perception Multi-Agent Collaboration</h3>
  <div class="pills">
    <span class="pill">Mobile Agent</span>
    <span class="pill">Visual Navigation</span>
    <span class="pill">Multi-Agent</span>
    <span class="pill">App Automation</span>
  </div>
  <p>Coordinates navigation, planning, and reflection agents directly on mobile operating system UI screens. Uses three specialized small AI agents to read smartphone screens: one plans the steps, one finds the button, and one checks if the action succeeded. Visual-grounded perception that translates UI screenshots into precise tap/swipe gesture coordinates without requiring app accessibility metadata. Increased automated task completion on complex multi-app workflows from 62% to over 84% on Android and iOS devices.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2406.01014">Read source →</a>
</article>

<article class="tile">
  <h3>OpenVLA: An Open-Source Vision-Language-Action Model for Generalist Robot Manipulation</h3>
  <div class="pills">
    <span class="pill">OpenVLA</span>
    <span class="pill">Robotics</span>
    <span class="pill">Edge Embodiment</span>
    <span class="pill">Vision-Language-Action</span>
  </div>
  <p>An open 7B parameter Vision-Language-Action foundation model controlling robotic arms directly from visual tokens. Gives robotic arms the ability to understand commands like 'pick up the yellow block' directly by looking at camera feeds and outputting arm movements. Integrates visual tokens into autoregressive generation, outputting direct 7-DoF robotic joint trajectories trained on 970,000 demonstrations. 5% higher task success rates than commercial robotic models, accelerating open physical robotics research.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2406.09246">Read source →</a>
</article>

<article class="tile">
  <h3>Octo: An Open-Source Generalist Robot Policy Foundation Model</h3>
  <div class="pills">
    <span class="pill">Octo</span>
    <span class="pill">Robotics</span>
    <span class="pill">Generalist Policy</span>
    <span class="pill">Diffusion Policy</span>
  </div>
  <p>Trained across diverse robot embodiments, controlling robot arms with diffusion-based motor policies. Built a universal robot brain that can control many different brands of robotic arms and hands without retraining from scratch. Employs transformer visual encodings with conditional action diffusion heads, supporting natural language commands and goal-image prompts. Demonstrated zero-shot generalization to new tabletop setups and robot hardware configurations across global robotics laboratories.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2405.12213">Read source →</a>
</article>

<article class="tile">
  <h3>MLC-LLM: Universal Machine Learning Compilation for Edge AI Devices</h3>
  <div class="pills">
    <span class="pill">MLC-LLM</span>
    <span class="pill">Compiler</span>
    <span class="pill">WebGPU</span>
    <span class="pill">Vulkan</span>
  </div>
  <p>Compiles LLMs directly into native WebGPU, Metal, OpenCL, and Vulkan binaries for browser and phone execution. A compiler that lets you write code once and run AI models natively inside web browsers, Android phones, iPhones, and Steam Decks. Uses Apache TVM Unity intermediate representation to automatically generate optimized GPU shader code for any target platform. Enabled client-side in-browser AI generation with zero server compute costs using consumer WebGPU acceleration.</p>
  <a class="tile-link" href="https://github.com/mlc-ai/mlc-llm">Read source →</a>
</article>

<article class="tile">
  <h3>MicroNet: Towards Image Recognition with Extremely Low FLOPs</h3>
  <div class="pills">
    <span class="pill">MicroNet</span>
    <span class="pill">Low FLOPs</span>
    <span class="pill">Dynamic Shift</span>
    <span class="pill">Mobile Vision</span>
  </div>
  <p>Scales neural networks down to under 10 MFLOPs for sub-milliwatt edge camera sensors. Strips down neural networks to use less computational power than a simple calculator while still identifying objects in camera images. Micro-factorized convolutions and dynamic shift activations that maximize information non-linearity under extreme parameter constraints. 4% top-1 accuracy on ImageNet with only 12 MFLOPs, enabling computer vision on solar-powered smart sensors.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2108.05894">Read source →</a>
</article>

<article class="tile">
  <h3>MobileViT: Light-weight, General-purpose, and Mobile-friendly Vision Transformer</h3>
  <div class="pills">
    <span class="pill">MobileViT</span>
    <span class="pill">Apple</span>
    <span class="pill">Hybrid Vision</span>
    <span class="pill">Mobile Architecture</span>
  </div>
  <p>Combines convolutions with transformers in a mobile-friendly block, achieving superior accuracy with 3M parameters. Apple combined traditional image filters (convolutions) with transformers so mobile cameras can recognize scenes with high accuracy using minimal battery. MobileViT block that treats transformers as convolutional convolutions, learning global representations without spatial information loss. Outperformed MobileNetV3 and DeiT on image classification and segmentation benchmarks, built directly into Apple ecosystem frameworks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2110.02178">Read source →</a>
</article>

</div>
