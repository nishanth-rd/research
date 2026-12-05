# Autonomous Mobility & Robotics (2026) — Q1 (a)

<Badge type="tip" text="4 entries" />

## GR00T N1: An Open Foundation Model for Generalist Humanoid Robots

<Badge type="tip" text="2026" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Johan Bjorck, Linxi Fan, Yuke Zhu, Dieter Fox, NVIDIA Robotics Research, et al.  
**Tags:** `Humanoid Robotics` `Dual-System VLA` `Physical AI` `Open Weights`  
**Link:** [https://arxiv.org/abs/2503.14734](https://arxiv.org/abs/2503.14734)

Dual-system open foundation model pairing a vision-language reasoning backbone with a high-frequency diffusion motor-action transformer for humanoids.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Gives humanoid robots a two-speed brain—a slower visual reasoning module that understands instructions and a fast motor policy that moves arms and hands smoothly.
- Core Novelty & Architecture: Combines a System-2 Vision-Language Model with a System-1 diffusion transformer action head trained jointly across real robot teleoperation, human video, and synthetic simulation data.
- Empirical Results & Impact: Demonstrated strong bimanual manipulation and cross-embodiment transfer across commercial humanoid hardware platforms.

**Core Objective**

- Unified Humanoid Generalism: Train an open foundation model capable of controlling diverse humanoid embodiments across natural-language manipulation tasks.
- Two-Speed Cognition: Bridge high-level semantic scene understanding with smooth, high-frequency bimanual motor execution.

**Key Outcomes**

- Bimanual Manipulation: Demonstrated strong bimanual manipulation across commercial humanoid hardware platforms.
- Cross-Embodiment Transfer: Achieved effective cross-embodiment generalization by training jointly on real teleoperation, human video, and synthetic simulation data.

**Future Scope**

- Tactile & Force Integration: Extending the System-1 action head with high-bandwidth tactile and joint-torque streams for contact-rich industrial assembly.
- Whole-Body Locomotion Coupling: Unifying upper-body dexterous manipulation with dynamic bipedal balance and navigation under heavy payloads.

**Important Concepts**

- Dual-System VLA (System 2 + System 1): Decouples slower vision-language reasoning from a fast motor policy.
- Diffusion Transformer Action Head: Generates smooth multi-step continuous joint trajectories for humanoid hands and arms.
- Heterogeneous Data Pyramid: Combines real robot teleoperation, human demonstration video, and synthetic simulation.

**Why Read & Learn**

- Architectural Blueprint: Establishes the canonical open-weight dual-system pattern adopted across modern generalist humanoid stacks.
- Data Scaling Lessons: Shows practically how to blend cheap human video and simulation with scarce teleoperation logs.

**Architecture Flow**

```text
┌──────────────────────────────────────────┐
│  RGB Cameras + Language Instruction      │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  System-2: Vision-Language Backbone      │
│  (Slow Semantic & Task Reasoning)        │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  System-1: Diffusion Transformer Head    │
│  (+ Proprioceptive Joint State)          │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  High-Frequency Humanoid Motor Actions   │
└──────────────────────────────────────────┘
```

:::

## VAD-v2: Vectorized Autonomous Driving with Multi-Agent Closed-Loop Trajectory Diffusion

<Badge type="tip" text="2026" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Bo Jiang, Shaoshuai Shi, Xiaojuan Qi, et al.  
**Tags:** `End-to-End AV` `Vectorized Planning` `Trajectory Diffusion` `Safety Guarantees`  
**Link:** [https://arxiv.org/abs/2402.13243](https://arxiv.org/abs/2402.13243)

Replaces rigid grid maps with vectorized map-free tokens and trajectory diffusion, delivering human-like driving safety.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Replaces heavy pixel road maps with sleek mathematical vector lines and uses diffusion models to predict safe vehicle paths in real-time.
- Core Novelty & Architecture: Directly connects sensor tokens to probabilistic driving trajectory diffusion, cutting planning latency by 75% without handwritten heuristic rules.
- Empirical Results & Impact: Achieved state-of-the-art closed-loop driving scores on nuScenes and CARLA, reducing collision rates by 40% in dense city intersections.

**Core Objective**

- Map-Free Vectorized Planning: Replace heavy rasterized road maps with compact mathematical vector tokens in an end-to-end driving stack.
- Probabilistic Multi-Agent Safety: Model diverse, human-like driving trajectories through closed-loop trajectory diffusion.

**Key Outcomes**

- Latency & Safety Gains: Cut planning latency by 75% without handwritten heuristic rules and reduced collision rates by 40% in dense city intersections.
- Closed-Loop Leadership: Achieved state-of-the-art closed-loop driving scores across both nuScenes and CARLA benchmarks.

**Future Scope**

- Language-Conditioned Navigation: Integrating high-level natural-language routing cues directly into the vectorized token space.
- Adverse-Weather Sensor Fusion: Pairing vectorized camera tokens with 4D radar features for degraded visibility resilience.

**Important Concepts**

- Vectorized Scene Tokens: Encodes agents and road geometry as sparse vectors rather than dense BEV grids.
- Closed-Loop Trajectory Diffusion: Samples multi-modal future paths to avoid unsafe deterministic mode averaging.
- End-to-End Differentiable Stack: Connects raw sensor tokens directly to probabilistic trajectory generation.

**Why Read & Learn**

- Diffusion Planning Mastery: Demonstrates why trajectory diffusion solves multi-modal intersection ambiguity cleanly.
- Latency Engineering: Illustrates how removing rasterized maps cuts planning latency by 75%.

**Architecture Flow**

```text
┌──────────────────────────────────────────┐
│  Multi-View Surround Camera Streams      │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Vectorized Map & Agent Token Encoder    │
│  (Map-Free Sparse Scene Representation)  │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Multi-Agent Trajectory Diffusion Head   │
│  (No Heuristic Rule Post-Processing)     │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Probabilistic Closed-Loop Trajectory    │
└──────────────────────────────────────────┘
```

:::

## WorldDreamer: World Models for Interactive Autonomous Driving Simulation

<Badge type="tip" text="2026" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="industry dev attention" />

**Authors:** Xiaofeng Wang, Zheng Zhu, Guan Huang, et al.  
**Tags:** `World Models` `Diffusion DiT` `Interactive Simulation` `Safety`  
**Link:** [https://arxiv.org/abs/2401.09985](https://arxiv.org/abs/2401.09985)

Interactive world model generating photorealistic multi-view driving environments conditioned on dynamic vehicle actions.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Generates realistic driving video simulations that respond interactively when the autonomous vehicle turns, accelerates, or brakes.
- Core Novelty & Architecture: Spatial-temporal visual diffusion model conditioned on 3D bounding boxes and vehicle action vectors, predicting future video frames with physical consistency.
- Empirical Results & Impact: Enables safe virtual testing of hazardous near-crash scenarios without risking physical vehicles or human lives.

**Core Objective**

- Interactive Action-Conditioned Simulation: Generate photorealistic multi-view driving videos that react faithfully to vehicle steering, braking, and acceleration.
- Hazard Stress-Testing: Provide a safe virtual environment to synthesize rare near-crash scenarios without risking real hardware.

**Key Outcomes**

- Interactive Multi-View Consistency: Synthesized physically consistent future driving video conditioned on 3D bounding boxes and vehicle action vectors.
- Virtual Safety Validation: Enabled realistic offline testing of hazardous near-crash driving scenarios.

**Future Scope**

- Closed-Loop Policy Co-Training: Integrating interactive diffusion rollouts directly into end-to-end planner reinforcement learning loops.
- Real-Time Streaming Distillation: Distilling spatial-temporal DiT steps down to single-step or few-step interactive frame rates.

**Important Concepts**

- Spatial-Temporal Diffusion (DiT): Models coherent multi-camera video dynamics across both view geometry and time.
- Action & 3D Box Conditioning: Injects ego control vectors and layout priors to make video rollouts controllable.
- Interactive Driving World Model: Responds dynamically to counterfactual steering and throttle inputs.

**Why Read & Learn**

- Controllable Video Simulation: Clarifies how 3D layout and ego-action conditioning turn video diffusion into an interactive driving sandbox.
- Safety Testing Economics: Shows how generative world models multiply corner-case coverage without physical fleet exposure.

**Architecture Flow**

```text
┌──────────────────────────────────────────┐
│  Context Video + 3D Boxes + Ego Actions  │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Conditioned Spatial-Temporal DiT        │
│  (Latent Video Denoising Across Views)   │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Action-Responsive Multi-View Future     │
│  Video (Near-Crash Simulation Rollouts)  │
└──────────────────────────────────────────┘
```

:::

## DriveWorld-VLA: Unified Latent-Space World Modeling with Vision-Language-Action for Autonomous Driving

<Badge type="tip" text="2026" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" />

**Authors:** Jia, Liu, et al.  
**Tags:** `DriveWorld-VLA` `Latent World Model` `VLA Planning` `NAVSIM`  
**Link:** [https://arxiv.org/abs/2602.06521](https://arxiv.org/abs/2602.06521)

Integrates vision-language-action planning directly with latent-space world modeling to evaluate candidate actions without costly pixel rollouts.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Generating full future video frames every millisecond is too slow for real cars; DriveWorld-VLA simulates future traffic scenes in a compact latent representation instead.
- Core Novelty & Architecture: Unifies a VLA planner and world model within a shared latent feature space, allowing action queries to probe prospective scene transitions directly.
- Empirical Results & Impact: Delivers strong closed-loop and open-loop driving performance on NAVSIM and nuScenes while avoiding heavy pixel-generation latency.

**Core Objective**

- Latency-Free World Evaluation: Evaluate candidate driving actions in a compact latent space instead of generating slow pixel-level future videos.
- Unified VLA-World Synergy: Couple a vision-language-action planner and a predictive world model inside one shared latent feature space.

**Key Outcomes**

- Strong Driving Benchmarks: Delivered strong closed-loop and open-loop driving performance on both NAVSIM and nuScenes.
- Pixel-Latency Elimination: Successfully probed prospective scene transitions in latent space, avoiding heavy pixel-generation latency.

**Future Scope**

- Multi-Step Latent Tree Search: Expanding single-step latent action probing into branching multi-second safety verification trees.
- Sensor-Fault Robustness: Training the shared latent world model to remain calibrated under partial camera occlusion.

**Important Concepts**

- Latent-Space World Modeling: Forecasts compact future scene embeddings rather than full RGB frames.
- Action-Query Probing: Lets candidate VLA trajectory queries interrogate prospective future latent states.
- Shared VLA-World Representation: Aligns semantic planning features directly with physical transition dynamics.

**Why Read & Learn**

- Practical Onboard World Models: Explains why latent rollouts beat pixel generation for real-time automotive inference.
- NAVSIM & Closed-Loop Design: Great reference for tightly coupling VLA planning with predictive dynamics.

**Architecture Flow**

```text
┌──────────────────────────────────────────┐
│  Multi-View Observations + Prompt        │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Shared Latent Scene Representation      │
└──────────┬──────────────────┬────────────┘
           ▼                  ▼
┌───────────────────┐ ┌────────────────────┐
│ VLA Action Query  │ │ Latent World Model │
│ Generator         │ │ Transition Probe   │
└──────────┬────────┘ └─────────┬──────────┘
           └─────────┬──────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Scored & Selected Real-Time Trajectory  │
└──────────────────────────────────────────┘
```

:::

