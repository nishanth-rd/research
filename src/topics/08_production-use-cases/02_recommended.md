# Recommended Production Deployments

Real-world AI, ML, and EdgeAI deployments and industry case studies in recommended.

<div class="tile-grid">

<article class="tile">
  <h3>Local-First Coding Agents &amp; Sub-50ms Tab Autocomplete</h3>
  <div class="pills">
    <span class="pill">Local LLM</span>
    <span class="pill">llama.cpp</span>
    <span class="pill">MLX</span>
    <span class="pill">Code Completion</span>
  </div>
  <p>Developers run quantized 3B–14B open code models locally for instant inline completion and private repo editing without sending proprietary source code to external clouds. cpp, Ollama, or MLX. Combines Fill-in-the-Middle (FIM) quantized weights (Q4_K_M / 4-bit MLX) with speculative decoding and local tree-sitter repository context. Delivers sub-50ms keystroke suggestions offline on flights or air-gapped networks while satisfying strict enterprise IP compliance.</p>
  <a class="tile-link" href="https://github.com/ggml-org/llama.cpp">Read source →</a>
</article>

<article class="tile">
  <h3>Autonomous Multi-File Issue Resolution &amp; Automated PR Verification</h3>
  <div class="pills">
    <span class="pill">Coding Harnesses</span>
    <span class="pill">SWE-bench</span>
    <span class="pill">Test Verification</span>
    <span class="pill">Git Worktrees</span>
  </div>
  <p>Production engineering teams deploy sandboxed coding harnesses that reproduce bugs, patch multiple files, run test suites, and verify diffs before human review. Single-turn chat snippets are obsolete for real repos; modern coding agents operate inside deterministic harnesses with shell, linter, and test-runner feedback loops. Pairs reasoning-tuned LLMs with local AST search, isolated git worktrees, and edge/local verifier models to prune failing edits early. Standard workflow across high-velocity engineering orgs for backlog triage, dependency migrations, and automated regression test generation.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2609.00006">Read source →</a>
</article>

<article class="tile">
  <h3>On-Device Smartphone Summarization, Rewriting &amp; Private Memory</h3>
  <div class="pills">
    <span class="pill">Mobile NPU</span>
    <span class="pill">ExecuTorch</span>
    <span class="pill">4-Bit Quantization</span>
    <span class="pill">Offline AI</span>
  </div>
  <p>5B–3B instruction models directly on mobile NPUs and CPUs for private notification triage and offline writing. Summarizing messages, drafting replies, and searching personal notes happens directly on the phone chip without uploading private user data to cloud servers. Leverages latency-guided architectures (such as MobileLLM-Flash), 4-bit/sub-byte weight packing, and ExecuTorch/XNNPACK NPU delegates. Cuts cloud inference expenses for high-frequency mobile features while delivering instant zero-connectivity responsiveness.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2603.15954">Read source →</a>
</article>

<article class="tile">
  <h3>Large-Scale Personalized Recommender &amp; Ranking Systems (Two-Tower + DLRM)</h3>
  <div class="pills">
    <span class="pill">RecSys</span>
    <span class="pill">Two-Tower</span>
    <span class="pill">DLRM</span>
    <span class="pill">Multi-Task Ranking</span>
  </div>
  <p>Consumer platforms retrieve hundreds of candidates from billion-item catalogs in milliseconds via Two-Tower ANN search before multi-task neural ranking. Video, music, and shopping feeds filter millions of items down to top personalized picks in &amp;lt;50ms using fast retrieval followed by deep ranking. Pairs Two-Tower user/item embeddings indexed in GPU/HNSW ANN stores with cross-feature deep ranking (DLRM/DCNv2) and multi-objective calibration. Drives core engagement, cold-start discovery, and conversion across global digital platforms.</p>
  <a class="tile-link" href="https://github.com/facebookresearch/dlrm">Read source →</a>
</article>

<article class="tile">
  <h3>End-to-End ADAS Perception &amp; Multimodal Trajectory Planning</h3>
  <div class="pills">
    <span class="pill">ADAS</span>
    <span class="pill">End-to-End AV</span>
    <span class="pill">Automotive Edge</span>
    <span class="pill">Zonal Compute</span>
  </div>
  <p>Vehicles run unified multi-camera perception and planning models directly on automotive-grade edge SoCs for deterministic sub-50ms hazard avoidance. Modern driver-assistance stacks replace brittle hand-coded rules with unified neural networks processing surround cameras and depth sensors locally in the vehicle. Quantized INT8/FP8 vision-action transformers and latent world models compiled for safety-certified automotive NPUs. Improves lane-keeping, unprotected turn handling, and rare road-hazard generalization with zero cellular dependency.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2410.23262">Read source →</a>
</article>

<article class="tile">
  <h3>Real-Time Marketplace Dynamic Pricing, Routing &amp; ETA Prediction</h3>
  <div class="pills">
    <span class="pill">Dynamic Pricing</span>
    <span class="pill">ETA ML</span>
    <span class="pill">Causal Elasticity</span>
    <span class="pill">Graph + GBDT</span>
  </div>
  <p>Two-sided marketplaces predict hyper-local supply-demand elasticity, graph travel times, and dynamic quotes within tens of milliseconds per request. Ride-share, food delivery, and travel platforms continuously price trips and predict arrival times by combining live spatial telemetry with causal demand models. Pairs streaming Kafka/Flink geospatial aggregates with Graph Neural Networks for road-segment ETAs and causal uplift/GBDT pricing optimizers. Balances marketplace liquidity, cuts idle driver deadhead miles, and improves ETA accuracy under dynamic traffic.</p>
  <a class="tile-link" href="https://lightgbm.readthedocs.io/">Read source →</a>
</article>

<article class="tile">
  <h3>TinyML Vibration, Acoustic &amp; Thermal Predictive Maintenance</h3>
  <div class="pills">
    <span class="pill">TinyML</span>
    <span class="pill">Predictive Maintenance</span>
    <span class="pill">Anomaly Detection</span>
    <span class="pill">IIoT</span>
  </div>
  <p>Sub-megabyte neural anomaly detectors embedded directly inside motor and turbine sensors flag bearing wear weeks before failure without streaming raw telemetry. Factories attach smart vibration and acoustic sensors to motors and pumps that learn normal operating signatures and emit alerts only when wear begins. Compact autoencoders and quantized 1D-CNNs benchmarked via MLPerf Tiny running on ARM Cortex-M and RISC-V microcontrollers. Cuts unplanned assembly-line downtime dramatically while extending sensor battery life to years.</p>
  <a class="tile-link" href="https://github.com/mlcommons/tiny">Read source →</a>
</article>

<article class="tile">
  <h3>Compact Vision-Language-Action (VLA) Control for Warehouse &amp; Assembly Robots</h3>
  <div class="pills">
    <span class="pill">TinyVLA</span>
    <span class="pill">Physical AI</span>
    <span class="pill">Robotic Manipulation</span>
    <span class="pill">Edge Control</span>
  </div>
  <p>Mobile manipulators and cobots run distilled VLA + diffusion policies locally at 30–50Hz to grasp varied objects without hard-coded pick trajectories. Warehouse and factory arms previously broke whenever parts shifted orientation; compact VLA models let robots adapt visually in real time on onboard chips. Lightweight multimodal backbones paired with diffusion action heads (such as TinyVLA) quantized onto robot edge modules. Slashes deployment reprogramming time for bin picking, kitting, and unstructured logistics sorting.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2409.12514">Read source →</a>
</article>

<article class="tile">
  <h3>GPU Sim-to-Real Locomotion &amp; Bimanual Policy Transfer for Humanoids</h3>
  <div class="pills">
    <span class="pill">Isaac Lab</span>
    <span class="pill">MuJoCo</span>
    <span class="pill">GR00T N1</span>
    <span class="pill">Sim-to-Real</span>
  </div>
  <p>Robotics engineers train locomotion and dexterous manipulation policies across thousands of parallel GPU physics instances before flashing them onto onboard robot compute. Training robots purely in the real world is too slow and breaks hardware; teams train robust policies across domain-randomized GPU physics simulations first. Combines GPU-parallel simulators (Isaac Lab, MuJoCo MJX, Genesis) with Vision-Language-Action control (GR00T N1, π0) deployed on edge robot SoCs. Compresses robot skill bring-up from months of physical trials to hours of simulated RL plus minimal real-world fine-tuning.</p>
  <a class="tile-link" href="https://github.com/isaac-sim/IsaacLab">Read source →</a>
</article>

<article class="tile">
  <h3>On-Premise Medical Imaging Triage &amp; Portable Ultrasound Guidance</h3>
  <div class="pills">
    <span class="pill">MONAI</span>
    <span class="pill">Medical Imaging</span>
    <span class="pill">On-Premise AI</span>
    <span class="pill">HIPAA Privacy</span>
  </div>
  <p>Hospitals and portable diagnostic scanners run PyTorch/MONAI segmentation and triage models inside local clinical hardware so patient scans never exit hospital walls. Radiology departments and point-of-care ultrasound devices flag critical strokes, nodules, and scan anomalies immediately inside local hospital infrastructure. 3D U-Net and vision-transformer pipelines built with Project MONAI and compiled with TensorRT/ONNX Runtime for scanner-adjacent edge GPUs. Cuts critical diagnostic triage time from hours to seconds while maintaining strict HIPAA and GDPR data residency.</p>
  <a class="tile-link" href="https://github.com/Project-MONAI/MONAI">Read source →</a>
</article>

<article class="tile">
  <h3>Sub-5ms Real-Time Payment Fraud &amp; Graph Anomaly Scoring</h3>
  <div class="pills">
    <span class="pill">Fraud Detection</span>
    <span class="pill">Sub-5ms Inference</span>
    <span class="pill">Tabular + Graph ML</span>
    <span class="pill">ONNX</span>
  </div>
  <p>Payment processors evaluate gradient-boosted ensembles and compact neural graph embeddings inline at regional edge POPs before authorizing card transactions. Every card swipe or instant transfer passes through inline ML risk models that must score fraud likelihood in single-digit milliseconds. Tree ensembles (XGBoost/LightGBM/scikit-learn) and compact sequence encoders compiled via ONNX Runtime at regional payment gateways. Blocks account-takeover and synthetic payment bursts instantly while keeping false declines minimal.</p>
  <a class="tile-link" href="https://github.com/scikit-learn/scikit-learn">Read source →</a>
</article>

<article class="tile">
  <h3>Multi-Echelon Demand Forecasting &amp; Automated Inventory Replenishment</h3>
  <div class="pills">
    <span class="pill">Demand Forecasting</span>
    <span class="pill">Quantile ML</span>
    <span class="pill">Inventory Optimization</span>
    <span class="pill">Time-Series</span>
  </div>
  <p>Global retailers forecast SKU-store-day demand quantiles across millions of products and feed uncertainty distributions directly into replenishment solvers. Predicting exact average sales is not enough when supplier lead times vary; supply-chain ML outputs full demand probability ranges to balance stockouts against overstock. Global quantile GBDTs and temporal fusion transformers trained across millions of hierarchical SKU time series feeding stochastic inventory optimization. Slashes perishable spoilage, reduces emergency air-freight costs, and raises on-shelf availability.</p>
  <a class="tile-link" href="https://github.com/scikit-learn/scikit-learn">Read source →</a>
</article>

<article class="tile">
  <h3>Grounded Enterprise Support Agents &amp; Policy-Constrained Resolution</h3>
  <div class="pills">
    <span class="pill">Customer AI</span>
    <span class="pill">Policy Guardrails</span>
    <span class="pill">Tool Verification</span>
    <span class="pill">Human Escalation</span>
  </div>
  <p>Support platforms pair intent classifiers, permissioned order/billing tool APIs, and strict policy verification to resolve routine tickets cleanly and escalate complex edge cases. Modern support agents do not invent refunds; they look up verified customer state via scoped APIs, check deterministic policy rules, and hand off tricky cases with full context. Combines fast intent/routing classifiers, grounded RAG over policy docs, deterministic refund/policy engines, and confidence-based human handoff. Cuts median ticket wait times dramatically while preserving strict financial and policy compliance.</p>
  <a class="tile-link" href="https://modelcontextprotocol.io/introduction">Read source →</a>
</article>

<article class="tile">
  <h3>Prompt-Injection Hardening &amp; Sandboxed Tool Execution for Production Agents</h3>
  <div class="pills">
    <span class="pill">Prompt Injection</span>
    <span class="pill">AgentDojo</span>
    <span class="pill">Meta-SecAlign</span>
    <span class="pill">Tool Sandboxing</span>
  </div>
  <p>Production agent platforms enforce instruction-hierarchy tuning, least-privilege tool scopes, and AgentDojo red-team gates before connecting LLMs to email or internal APIs. When agents browse external docs or tickets, hidden instructions can hijack tool calls; modern deployments harden both model weights and sandbox permissions. Combines preference-tuned injection resistance (Meta-SecAlign) with local lightweight classifier guards and strict tool-capability scoping. Enables safe enterprise automation across CRM, finance, and developer support without exposing sensitive APIs to untrusted text.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2507.02735">Read source →</a>
</article>

<article class="tile">
  <h3>Multimodal Document Parsing &amp; Quantized Hybrid Vector Retrieval</h3>
  <div class="pills">
    <span class="pill">Docling</span>
    <span class="pill">Qdrant</span>
    <span class="pill">LanceDB</span>
    <span class="pill">Hybrid RAG</span>
  </div>
  <p>Teams parse complex PDFs, engineering tables, and diagrams locally with Docling and index dense + sparse embeddings into Rust/columnar vector engines. Naive text chunking destroys tables and schemas; modern retrieval stacks parse layout-aware structure locally before hybrid vector indexing. Runs local document-layout vision models (Docling) feeding binary/scalar-quantized HNSW or Lance indexes (Qdrant, LanceDB, pgvector). Dramatically cuts retrieval hallucinations on technical manuals, financial filings, and compliance archives.</p>
  <a class="tile-link" href="https://github.com/docling-project/docling">Read source →</a>
</article>

<article class="tile">
  <h3>In-Silico Biomolecular Binding, Protein Design &amp; High-Speed Weather Modeling</h3>
  <div class="pills">
    <span class="pill">AlphaFold 3</span>
    <span class="pill">ESM3</span>
    <span class="pill">Aurora</span>
    <span class="pill">Scientific ML</span>
  </div>
  <p>Biotech and climate teams deploy structure-diffusion and Earth-system foundation models to screen drug targets and regional weather risks in seconds. Replaces weeks of wet-lab structural trial-and-error and supercomputer weather simulations with fast, accurate scientific foundation models. Combines biomolecular diffusion/protein language models (AlphaFold 3, ESM3) and 3D Swin Earth-system transformers (Aurora, GenCast). Accelerates candidate antibody screening, enzyme engineering, and hyper-local renewable/disaster forecasting.</p>
  <a class="tile-link" href="https://doi.org/10.1038/s41586-024-07487-w">Read source →</a>
</article>

</div>
