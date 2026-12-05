# Autonomous Mobility & Robotics (2026) — Q1 (b)

<Badge type="tip" text="1 entries" />

## Street Gaussians: Modeling Dynamic Urban Scenes with Gaussian Splatting

<Badge type="tip" text="2026" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Yunzhi Yan, Haotong Lin, Chenggang Li, Zhengfei Kuang, Xiaowei Zhou, et al.  
**Tags:** `3D Gaussian Splatting` `Dynamic Scenes` `Simulation` `Digital Twin`  
**Link:** [https://arxiv.org/abs/2401.01339](https://arxiv.org/abs/2401.01339)

Models urban streets as separate static backgrounds and tracked dynamic vehicle Gaussians for real-time photorealistic driving simulation.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Turns recorded street drives into editable, real-time 3D simulations where moving cars can be repositioned or re-rendered from novel viewpoints.
- Core Novelty & Architecture: Decomposes dynamic urban environments into static background Gaussians and foreground object point clouds with tracked 4D spherical harmonics.
- Empirical Results & Impact: Achieves real-time novel-view synthesis at over 100 FPS on urban driving benchmarks, outperforming dynamic NeRF simulation pipelines.

**Core Objective**

- Editable Neural Street Twins: Convert recorded urban drives into photorealistic, editable 3D scenes where vehicles can be moved or re-rendered.
- Real-Time Dynamic View Synthesis: Achieve interactive frame rates for closed-loop camera simulation without slow NeRF ray-marching.

**Key Outcomes**

- Real-Time Rendering Speed: Achieved real-time novel-view synthesis at over 100 FPS on urban driving benchmarks.
- Dynamic Scene Decomposition: Outperformed dynamic NeRF simulation pipelines by separating static backgrounds from tracked dynamic vehicle Gaussians.

**Future Scope**

- Relighting & Weather Editing: Extending 4D spherical harmonics to alter sun angle, wet reflections, and fog density dynamically.
- Multi-Sensor LiDAR + Radar Splatting: Coupling visual Gaussians with physically accurate LiDAR and radar return simulation.

**Important Concepts**

- Static-Dynamic Gaussian Decomposition: Separates fixed road geometry from moving foreground vehicle point clouds.
- Tracked 4D Spherical Harmonics: Models view-dependent vehicle appearance smoothly across trajectories.
- Real-Time 3DGS Simulation: Enables fast closed-loop camera rendering at >100 FPS.

**Why Read & Learn**

- 3DGS for AV Simulation: Essential architecture behind modern log-replay neural simulators replacing slow NeRF pipelines.
- Editable Scene Design: Shows how object-level Gaussian separation allows counterfactual vehicle placement.

**Architecture Flow**

```text
┌──────────────────────────────────────────┐
│  Multi-Camera Drive Logs + 3D Tracks     │
└──────────┬──────────────────┬────────────┘
           ▼                  ▼
┌───────────────────┐ ┌────────────────────┐
│ Static Background │ │ Foreground Vehicle │
│ Gaussians         │ │ 4D SH Gaussians    │
└──────────┬────────┘ └─────────┬──────────┘
           └─────────┬──────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Pose-Editable Composition + Rasterizer  │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  >100 FPS Novel-View Street Simulation   │
└──────────────────────────────────────────┘
```

:::

