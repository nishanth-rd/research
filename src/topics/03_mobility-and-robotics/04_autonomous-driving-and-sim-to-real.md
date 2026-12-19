# Autonomous Driving, Planning & Sim-to-Real

End-to-end autonomous driving stacks, motion planning, closed-loop world simulators, and real-world fleet deployments.

<div class="tile-grid">

<article class="tile">
  <h3>SparseDrive: End-to-End Autonomous Driving with Sparse Scene Representation</h3>
  <div class="pills">
    <span class="pill">SparseDrive</span>
    <span class="pill">Sparse Tokens</span>
    <span class="pill">Low Latency</span>
    <span class="pill">End-to-End</span>
  </div>
  <p>Achieves end-to-end autonomous driving with asymmetric sparse tokens, running at 30 FPS on automotive hardware. Self-driving software often runs too slowly on car computers. SparseDrive strips away redundant pixels, processing only critical road points at 30 frames per second. Fully sparse architecture where detection, motion prediction, and trajectory planning all operate over sparse spatial queries.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2405.19620">Read source →</a>
</article>

<article class="tile">
  <h3>VAD: Vectorized Scene Representation for Efficient Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">VAD</span>
    <span class="pill">Vectorized Driving</span>
    <span class="pill">Planning</span>
    <span class="pill">Efficiency</span>
  </div>
  <p>The original vectorized autonomous driving framework that replaced rasterized maps with vector token queries. The foundational work that showed self-driving cars can replace heavy image maps with lightweight mathematical vector lines. Vectorized agent queries and map queries passed directly into a collision-aware trajectory planning head. Ran 3x faster than rasterized driving models while achieving superior open-loop planning accuracy on the nuScenes benchmark.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2303.12077">Read source →</a>
</article>

<article class="tile">
  <h3>DriveAdapter: Breaking the Representation Barrier Between LLMs and Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">DriveAdapter</span>
    <span class="pill">Adapter</span>
    <span class="pill">LLM Driving</span>
    <span class="pill">Planning</span>
  </div>
  <p>Lightweight adapter aligning high-level LLM reasoning outputs into low-level steering and acceleration controls. Connects smart conversational language models directly to vehicle steering wheels and brakes through a safe mathematical adapter layer. Two-stage alignment tuning bridging tokenized semantic decisions to continuous vehicle kinematic control policies. Proved that general-purpose foundation models can safely control physical vehicle hardware without losing underlying commonsense reasoning.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2310.01412">Read source →</a>
</article>

<article class="tile">
  <h3>Baidu Apollo 7.0: Architectural Advancements in Industrial Cloud-Edge Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">Apollo 7.0</span>
    <span class="pill">Open Source Autonomy</span>
    <span class="pill">Cyber RT</span>
    <span class="pill">Industrial Fleet</span>
  </div>
  <p>0, introducing microservice-based Cyber RT and high-precision sensor calibration. The open-source software stack that powers thousands of commercial robotaxis and autonomous buses in major metropolitan areas. Real-time deterministic communication middleware (Cyber RT) with micro-kernel scheduling optimized for multi-sensor hardware synchronization. Serves as the premier open-source industrial reference architecture for autonomous vehicle software engineering worldwide.</p>
  <a class="tile-link" href="https://apollo.auto/">Read source →</a>
</article>

</div>
