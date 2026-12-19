# Retail & Finance & Security

Real-world AI, ML, and EdgeAI deployments and industry case studies in retail & finance & security.

<div class="tile-grid">

<article class="tile">
  <h3>In-Store Edge Vision for Real-Time Inventory, Queue &amp; Loss Prevention</h3>
  <div class="pills">
    <span class="pill">Smart Retail</span>
    <span class="pill">Edge NPU</span>
    <span class="pill">Shelf Analytics</span>
    <span class="pill">Multi-Stream Vision</span>
  </div>
  <p>Retail stores process dozens of shelf and checkout camera feeds locally on compact NPU appliances to spot stockouts and scan anomalies without cloud video egress. Streaming raw HD video from thousands of retail aisles to the cloud is cost-prohibitive; store-level edge NPU boxes analyze streams locally in real time. Multi-stream INT8 vision detectors running on discrete ASIC NPUs (evaluated in modern NPU benchmarks) emitting lightweight JSON inventory events. Reduces out-of-stock shelf hours and checkout shrinkage while keeping customer imagery inside local store appliances.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2609.13166">Read source →</a>
</article>

<article class="tile">
  <h3>Causal Churn Uplift Modeling &amp; Customer Lifetime Value (LTV) Optimization</h3>
  <div class="pills">
    <span class="pill">Causal Uplift</span>
    <span class="pill">Churn ML</span>
    <span class="pill">Survival Analysis</span>
    <span class="pill">LTV Modeling</span>
  </div>
  <p>Subscription and telecom ML teams combine survival analysis with causal uplift trees to target retention offers strictly to persuadable customers. Giving discounts to everyone predicted to churn wastes margin on customers who were staying anyway or leaving regardless; causal uplift targets only persuadables. Pairs survival/hazard models for LTV with Meta-learners (T/X/DR-Learner) and randomized control holdouts. Delivers higher net retention ROI than standard predictive churn classification.</p>
  <a class="tile-link" href="https://scikit-learn.org/stable/">Read source →</a>
</article>

<article class="tile">
  <h3>On-Device Endpoint Threat Detection &amp; Zero-Trust Network Anomaly ML</h3>
  <div class="pills">
    <span class="pill">Cybersecurity ML</span>
    <span class="pill">Endpoint Edge</span>
    <span class="pill">Anomaly Detection</span>
    <span class="pill">Zero-Trust</span>
  </div>
  <p>Lightweight sequence and behavioral ML models run inside endpoint security agents and edge routers to quarantine ransomware and lateral movement offline. Modern ransomware encrypts local disks faster than cloud SOC alerts return; endpoint agents evaluate syscall and packet anomalies directly on the host. Sub-10MB quantized behavioral classifiers and flow-anomaly models embedded into C++/Rust endpoint daemons via ONNX Runtime. Halts zero-day payload execution and anomalous IoT beaconing even when endpoints are disconnected from central telemetry.</p>
  <a class="tile-link" href="https://github.com/microsoft/onnxruntime">Read source →</a>
</article>

<article class="tile">
  <h3>Hardware-Encrypted Confidential LLM Inference in Regulated Cloud Clusters</h3>
  <div class="pills">
    <span class="pill">Confidential AI</span>
    <span class="pill">GPU TEE</span>
    <span class="pill">Hardware Attestation</span>
    <span class="pill">Zero-Trust Cloud</span>
  </div>
  <p>Regulated enterprises run frontier models inside hardware-encrypted Hopper/Blackwell GPU TEEs so cloud providers cannot inspect prompts, KV caches, or weights. Bridges cloud GPU elasticity with strict data privacy by encrypting model memory directly inside CPU and GPU silicon. Combines cryptographic remote attestation with optimized encrypted PCIe transfers and TEE-aware serving engines. Unlocks cloud AI adoption for sensitive clinical, legal, and proprietary financial workflows previously blocked by compliance.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2509.18886">Read source →</a>
</article>

</div>
