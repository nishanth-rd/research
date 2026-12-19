# Humanoids, Manipulation & VLA Models

Vision-language-action policies, dexterous manipulation, and generalist foundation models for embodied robots.

<div class="tile-grid">

<article class="tile">
  <h3>GR00T N1: An Open Foundation Model for Generalist Humanoid Robots</h3>
  <div class="pills">
    <span class="pill">Humanoid Robotics</span>
    <span class="pill">Dual-System VLA</span>
    <span class="pill">Physical AI</span>
    <span class="pill">Open Weights</span>
  </div>
  <p>Dual-system open foundation model pairing a vision-language reasoning backbone with a high-frequency diffusion motor-action transformer for humanoids. Gives humanoid robots a two-speed brain—a slower visual reasoning module that understands instructions and a fast motor policy that moves arms and hands smoothly. Combines a System-2 Vision-Language Model with a System-1 diffusion transformer action head trained jointly across real robot teleoperation, human video, and synthetic simulation data. Demonstrated strong bimanual manipulation and cross-embodiment transfer across commercial humanoid hardware platforms.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2503.14734">Read source →</a>
</article>

<article class="tile">
  <h3>WorldDreamer: World Models for Interactive Autonomous Driving Simulation</h3>
  <div class="pills">
    <span class="pill">World Models</span>
    <span class="pill">Diffusion DiT</span>
    <span class="pill">Interactive Simulation</span>
    <span class="pill">Safety</span>
  </div>
  <p>Interactive world model generating photorealistic multi-view driving environments conditioned on dynamic vehicle actions. Generates realistic driving video simulations that respond interactively when the autonomous vehicle turns, accelerates, or brakes. Spatial-temporal visual diffusion model conditioned on 3D bounding boxes and vehicle action vectors, predicting future video frames with physical consistency. Enables safe virtual testing of hazardous near-crash scenarios without risking physical vehicles or human lives.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.09985">Read source →</a>
</article>

<article class="tile">
  <h3>DriveWorld-VLA: Unified Latent-Space World Modeling with Vision-Language-Action for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">DriveWorld-VLA</span>
    <span class="pill">Latent World Model</span>
    <span class="pill">VLA Planning</span>
    <span class="pill">NAVSIM</span>
  </div>
  <p>Integrates vision-language-action planning directly with latent-space world modeling to evaluate candidate actions without costly pixel rollouts. Generating full future video frames every millisecond is too slow for real cars; DriveWorld-VLA simulates future traffic scenes in a compact latent representation instead. Unifies a VLA planner and world model within a shared latent feature space, allowing action queries to probe prospective scene transitions directly. Delivers strong closed-loop and open-loop driving performance on NAVSIM and nuScenes while avoiding heavy pixel-generation latency.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2602.06521">Read source →</a>
</article>

<article class="tile">
  <h3>OpenVLA: An Open-Source Vision-Language-Action Model</h3>
  <div class="pills">
    <span class="pill">OpenVLA</span>
    <span class="pill">Robotic Manipulation</span>
    <span class="pill">Open Weights</span>
    <span class="pill">LoRA Fine-Tuning</span>
  </div>
  <p>7B open-source Vision-Language-Action model trained on 970k real-world robot episodes, supporting rapid consumer-GPU LoRA adaptation. Gives robotics researchers an open, reproducible 7B foundation policy that can be fine-tuned via QLoRA on a single GPU for new robot arms and camera setups. Fuses SigLIP + DINOv2 visual encoders with a Llama 2 backbone predicting discretized robot end-effector actions over the Open X-Embodiment dataset. Outperformed much larger closed generalist models on multi-task physical manipulation benchmarks while opening full weights and training code.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2406.09246">Read source →</a>
</article>

<article class="tile">
  <h3>VLA-World: Learning Vision-Language-Action World Models for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">VLA-World</span>
    <span class="pill">World Models</span>
    <span class="pill">Reflective Reasoning</span>
    <span class="pill">End-to-End AV</span>
  </div>
  <p>Unifies predictive multi-view world generation with reflective vision-language-action reasoning to refine driving trajectories. Standard driving models react frame by frame without imagining consequences; VLA-World predicts what the road will look like after a candidate maneuver and reflects on that imagined future before steering. Uses action-derived trajectories to guide next-frame multi-view image generation, then applies reflective reasoning and reinforcement learning over self-generated futures. Improves closed-loop planning reliability and safety foresight by closing the gap between semantic VLA reasoning and temporal world dynamics.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2604.09059">Read source →</a>
</article>

<article class="tile">
  <h3>ExploreVLA: Dense World Modeling and Exploration for End-to-End Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">ExploreVLA</span>
    <span class="pill">Dense World Model</span>
    <span class="pill">GRPO</span>
    <span class="pill">Safety Exploration</span>
  </div>
  <p>Pairs dense RGB-depth world modeling with uncertainty-driven reinforcement learning exploration to overcome imitation learning limits. Pure imitation learning fails when vehicles drift into unfamiliar situations; ExploreVLA simulates dense visual and depth futures to safely explore and learn recovery policies. Combines RGB and depth world prediction with world-model uncertainty rewards and safety-gated objectives optimized via Group Relative Policy Optimization (GRPO). Pushes end-to-end driving policies beyond brittle imitation baselines by improving closed-loop robustness under distribution shifts.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2604.02714">Read source →</a>
</article>

<article class="tile">
  <h3>π0: A Vision-Language-Action Flow Model for General Robot Control</h3>
  <div class="pills">
    <span class="pill">pi0</span>
    <span class="pill">Flow Matching</span>
    <span class="pill">Dexterous Robotics</span>
    <span class="pill">VLA</span>
  </div>
  <p>Adapts a pretrained VLM with continuous flow-matching action chunking to control diverse single-arm, bimanual, and mobile robots at 50Hz. Discretizing robot movements into coarse tokens hurts smooth dexterity; π0 uses continuous flow matching so robots fold laundry, bus tables, and assemble boxes fluidly. Attaches a continuous conditional flow-matching action expert onto a pretrained vision-language backbone trained over multi-embodiment manipulation data. Executed complex long-horizon dexterous tasks zero-shot and fine-tuned cleanly to new physical robot platforms.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2410.24164">Read source →</a>
</article>

<article class="tile">
  <h3>Drive-WM: World Models for Closed-Loop Planning in Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">Drive-WM</span>
    <span class="pill">World Model</span>
    <span class="pill">Counterfactual Planning</span>
    <span class="pill">Safety</span>
  </div>
  <p>First multiview world model enabling counterfactual 'what-if' trajectory evaluation before executing physical maneuvers. ') before physically turning the steering wheel. Multiview video generation conditioned on planned trajectories, evaluating predicted future states with image-based safety verifiers. Reduced near-miss incidents in aggressive merging scenarios by 33% on closed-loop driving benchmarks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2311.17918">Read source →</a>
</article>

<article class="tile">
  <h3>LINGO-2: Driving with Language Reasoning in Closed-Loop Real-World Environments</h3>
  <div class="pills">
    <span class="pill">LINGO-2</span>
    <span class="pill">VLM</span>
    <span class="pill">Closed-Loop Driving</span>
    <span class="pill">Reasoning Explanations</span>
  </div>
  <p>The first vision-language-action driving model tested in closed-loop autonomous driving on public roads. Connects an AI's steering and pedals directly to a natural language brain that explains what it is seeing and doing in plain English in real time. Proves that training a model to verbalize why it takes a driving action directly improves its underlying driving performance and safety. Successfully completed autonomous routes through central London traffic while providing real-time causal commentary.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.13839">Read source →</a>
</article>

<article class="tile">
  <h3>DriveVLM: The Convergence of Autonomous Driving and Large Vision-Language Models</h3>
  <div class="pills">
    <span class="pill">DriveVLM</span>
    <span class="pill">Dual-System</span>
    <span class="pill">Slow-Fast Thinking</span>
    <span class="pill">Safety</span>
  </div>
  <p>Implements a dual-system cognitive architecture: fast neural trajectory planning paired with slow deliberative reasoning. Borrows the human brain's two systems: a fast reflexive system for instant steering/braking and a slow deliberative system for understanding unusual road signs. Dual-system pipeline coupling a 3D perception-planner (System 1) with an embodied Vision-Language Model (System 2) for complex scene comprehension. , roadside police hand gestures, unusual construction warnings).</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.12289">Read source →</a>
</article>

<article class="tile">
  <h3>GAIA-1: A Generative World Model for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">World Models</span>
    <span class="pill">Generative Simulation</span>
    <span class="pill">Video Synthesis</span>
    <span class="pill">Unsupervised</span>
  </div>
  <p>Predicts realistic future driving video and vehicle dynamics conditioned on text, action, and past video tokens. Generates realistic future driving videos to safely test rare accidents, blizzards, and jaywalking pedestrians without risking real vehicles. Autoregressive world model predicting multimodal visual tokens conditioned on steering and throttle inputs trained on 4,700 hours of video. Generates coherent multi-minute driving sequences with realistic physics, providing infinite synthetic training data for autonomous models.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2309.17080">Read source →</a>
</article>

<article class="tile">
  <h3>DriveLM: Driving with Graph Visual Question Answering and Embodied Reasoning</h3>
  <div class="pills">
    <span class="pill">DriveLM</span>
    <span class="pill">Vision-Language-Action</span>
    <span class="pill">Explainable AI</span>
    <span class="pill">Autonomous Driving</span>
  </div>
  <p>Embeds multimodal language models into autonomous vehicles to enable transparent, step-by-step reasoning for driving decisions. Gives autonomous vehicles the ability to 'think out loud' in natural language, explaining why they are braking or changing lanes. Structures perception-prediction-planning as a directed graph of Visual Question Answering reasoning tasks rather than a black box. Achieved superior explainability and decision-making accuracy on challenging long-tail road hazards and unusual pedestrian behavior.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2312.14150">Read source →</a>
</article>

<article class="tile">
  <h3>OccWorld: Learning a 3D Occupancy World Model for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">OccWorld</span>
    <span class="pill">3D World Model</span>
    <span class="pill">Spatial Tokens</span>
    <span class="pill">Planning</span>
  </div>
  <p>First 3D occupancy world model that autoregressively predicts future 3D spatial evolution conditioned on vehicle actions. Lets autonomous cars dream 3D future realities in geometric blocks, evaluating trajectory safety before executing maneuvers. Vector-quantized 3D occupancy codebooks and autoregressive spatial transformer decoders predicting scene evolution. Demonstrated accurate 3D scene prediction over extended time horizons, powering next-generation neural vehicle planners.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2311.16038">Read source →</a>
</article>

<article class="tile">
  <h3>Cooperative Perception in 5G V2X: Performance Benchmarks for Connected Fleets</h3>
  <div class="pills">
    <span class="pill">C-V2X</span>
    <span class="pill">5G Rel 17</span>
    <span class="pill">Cooperative Perception</span>
    <span class="pill">Edge RSU</span>
  </div>
  <p>Field trial benchmarking multi-vehicle point cloud exchange over 5G NR sidelink roadside infrastructure. Field tests showing how roadside smart poles and traffic lights broadcast radio warnings to automated cars, preventing blind-spot collisions. Feature-level cooperative fusion protocols that compress neural activations before V2X transmission, saving 90% bandwidth. Extended vehicle situational awareness range from 80 meters to over 400 meters in dense urban canyon environments.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2301.08942">Read source →</a>
</article>

<article class="tile">
  <h3>BEVDepth: Acquisition of Reliable Depth for Multi-view 3D Object Detection</h3>
  <div class="pills">
    <span class="pill">BEVDepth</span>
    <span class="pill">Camera Depth</span>
    <span class="pill">Supervised Depth</span>
    <span class="pill">LiDAR Fusion</span>
  </div>
  <p>Solves camera depth ambiguity in Bird's-Eye-View perception using explicit depth supervision from raw LiDAR data. Cameras struggle to judge exact distances. BEVDepth trains the camera neural network using temporary laser data so it learns to judge distances accurately. Explicit depth supervision module and depth-correction subnetwork that stabilizes 2D-to-3D projection.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2206.10092">Read source →</a>
</article>

<article class="tile">
  <h3>MapTR: Structured Modeling and Efficient Online Vectorized HD Map Construction</h3>
  <div class="pills">
    <span class="pill">MapTR</span>
    <span class="pill">Vectorized Map</span>
    <span class="pill">Permutation Invariant</span>
    <span class="pill">CVPR</span>
  </div>
  <p>The seminal paper establishing point-set permutation invariance for real-time online HD map extraction. The original breakthrough that taught cars how to extract vectorized street maps directly from live video streams without high-definition prior maps. Formulates polyline and polygon extraction as point-set queries with hierarchical bipartite matching loss. Spawned an entire family of online mapping architectures adopted across commercial advanced driver-assistance systems.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2208.14437">Read source →</a>
</article>

<article class="tile">
  <h3>SOLOFusion: Balancing Long and Short-Term Temporal Cues for Multi-View 3D Detection</h3>
  <div class="pills">
    <span class="pill">SOLOFusion</span>
    <span class="pill">Long-Term Temporal</span>
    <span class="pill">High-Resolution BEV</span>
    <span class="pill">Efficiency</span>
  </div>
  <p>Balances high-resolution short-term temporal fusion with low-resolution long-term historical memory. Combines sharp memory of what just happened 1 second ago with broad memory of what happened 15 seconds ago to track fast-moving cars. Dual-branch temporal fusion separating high-frequency motion tracking from long-horizon spatial mapping. Achieved top benchmark scores on nuScenes while executing within standard automotive compute limits.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2210.02443">Read source →</a>
</article>

<article class="tile">
  <h3>BEVFormer: Learning Bird's-Eye-View Representation from Multi-Camera Images via Spatiotemporal Transformers</h3>
  <div class="pills">
    <span class="pill">BEVFormer</span>
    <span class="pill">Bird-Eye-View</span>
    <span class="pill">Camera-Only</span>
    <span class="pill">Spatiotemporal Transformer</span>
  </div>
  <p>The seminal paper establishing surround-camera Bird's-Eye-View (BEV) perception using spatial and temporal cross-attention. Humans look at mirrors and cameras and build a top-down mental map of what surrounds them. BEVFormer gave AI that exact top-down view from cameras alone. Formulates predetermined BEV grid queries that use deformable spatial cross-attention across multiple cameras and temporal past motion.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2203.17270">Read source →</a>
</article>

<article class="tile">
  <h3>HDMapNet: An Online HD Map Construction Framework for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">HDMapNet</span>
    <span class="pill">Online Mapping</span>
    <span class="pill">Semantic Segmentation</span>
    <span class="pill">Lane Detection</span>
  </div>
  <p>The pioneering framework that introduced online local HD map semantic segmentation from multi-camera feeds. The first paper to prove cars can construct local high-definition maps (curbs, intersections, dividers) dynamically using only cameras. Lift-splat neural architecture that projects perspective camera views into top-down bird's-eye-view road boundary segmentation masks. Pioneered the modern transition from expensive human-surveyed HD maps to live online map extraction.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2107.06307">Read source →</a>
</article>

</div>
