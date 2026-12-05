# Autonomous Mobility & Robotics (2022) — General

<Badge type="tip" text="2 entries" />

## Baidu Apollo 7.0: Architectural Advancements in Industrial Cloud-Edge Autonomous Driving

<Badge type="tip" text="2022" /> <Badge type="info" text="opensource model" />

**Authors:** Apollo Open Autonomous Driving Platform Group  
**Tags:** `Apollo 7.0` `Open Source Autonomy` `Cyber RT` `Industrial Fleet`  
**Link:** [https://apollo.auto/](https://apollo.auto/)

Architectural documentation of Apollo 7.0, introducing microservice-based Cyber RT and high-precision sensor calibration.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: The open-source software stack that powers thousands of commercial robotaxis and autonomous buses in major metropolitan areas.
- Core Novelty & Architecture: Real-time deterministic communication middleware (Cyber RT) with micro-kernel scheduling optimized for multi-sensor hardware synchronization.
- Empirical Results & Impact: Serves as the premier open-source industrial reference architecture for autonomous vehicle software engineering worldwide.

**Core Objective**

- Industrial Autonomy Middleware: Provide an open-source, deterministic cloud-edge software architecture for commercial robotaxis and buses.
- Microservice Sensor Synchronization: Replace general-purpose robotics messaging bottlenecks with deterministic real-time scheduling.

**Key Outcomes**

- Commercial Fleet Deployment: Powers thousands of commercial robotaxis and autonomous buses in major metropolitan areas.
- Open Reference Standard: Serves as the premier open-source industrial reference architecture for autonomous vehicle software engineering.

**Future Scope**

- End-to-End Neural Stack Integration: Bridging deterministic Cyber RT microservices with unified VLA and transformer inference graphs.
- 5G-V2X Roadside Coordination: Integrating cooperative edge RSU telemetry cleanly into Cyber RT perception channels.

**Important Concepts**

- Cyber RT Deterministic Middleware: Micro-kernel user-space scheduler tailored for predictable multi-sensor autonomy pipelines.
- Zero-Copy Shared Memory Transport: Eliminates serialization latency for high-bandwidth camera and LiDAR frames.
- Cloud-Edge Simulation Loop: Connects onboard fleet logging to cloud-scale regression verification.

**Why Read & Learn**

- Systems Engineering Reference: Essential contrast to ML-only papers—teaches the real-time OS and middleware glue required to ship physical cars.
- Deterministic Scheduling: Explains how Cyber RT solves timing jitter across multi-sensor microservices.

**Architecture Flow**

```text
┌──────────────────────────────────────────┐
│  Synchronized Multi-Sensor Hardware      │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Cyber RT Deterministic Middleware       │
│  (Micro-Kernel Scheduling + Zero-Copy)   │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Microservice Perception -> Plan -> Ctrl │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Industrial Robotaxi & Cloud-Edge Loop   │
└──────────────────────────────────────────┘
```

:::

## CARLA: An Open Urban Driving Simulator for Autonomous Systems Verification

<Badge type="tip" text="2022" /> <Badge type="info" text="opensource model" />

**Authors:** Alexey Dosovitskiy, German Ros, Felipe Codevilla, et al.  
**Tags:** `CARLA` `Simulation` `Open Source` `Autonomous Benchmark`  
**Link:** [https://carla.org/](https://carla.org/)

The definitive open simulation platform for autonomous driving verification, sensor modeling, and benchmark leaderboards.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: An open-source, photorealistic driving simulator built on Unreal Engine where researchers can safely test and benchmark self-driving software.
- Core Novelty & Architecture: Physics-based vehicle dynamics, flexible multi-sensor configuration (cameras, LiDAR, radar, GNSS), and full weather and pedestrian behavior generation.
- Empirical Results & Impact: The standard academic benchmark used to evaluate virtually all autonomous driving neural networks before real-world track testing.

**Core Objective**

- Open Urban Driving Verification: Provide a photorealistic, open-source simulator for safely benchmarking autonomous driving systems.
- Flexible Sensor & Scenario Suite: Simulate configurable cameras, LiDAR, radar, GNSS, weather, and interactive traffic behaviors.

**Key Outcomes**

- Universal Academic Standard: Became the standard academic benchmark used to evaluate virtually all autonomous driving neural networks before track testing.
- Closed-Loop Leaderboard Ecosystem: Enabled standardized, reproducible evaluation of end-to-end policies in interactive urban traffic.

**Future Scope**

- 3DGS Neural Asset Integration: Blending photorealistic 3D Gaussian Splatting street reconstructions into Unreal physics loops.
- VLM & Humanoid Co-Simulation: Expanding urban traffic actor models with reactive language-driven pedestrian and vehicle agents.

**Important Concepts**

- Unreal Engine Physics & Rendering: Combines realistic vehicle dynamics with configurable multi-sensor outputs.
- Closed-Loop Traffic Simulation: Evaluates compounding steering errors rather than static open-loop log replay.
- Adversarial Scenario Benchmarks: Tests rare weather, pedestrian jaywalking, and red-light runners safely.

**Why Read & Learn**

- Benchmark Literacy: Every autonomous driving engineer should understand CARLA's closed-loop setup and leaderboard evaluation.
- Safe Pre-Track Validation: Demonstrates how configurable sensor simulation catches regressions before physical testing.

**Architecture Flow**

```text
┌──────────────────────────────────────────┐
│  CARLA Unreal World + Traffic Manager    │
│  (Physics, Weather, Pedestrians, Roads)  │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Configurable Sensor Rig                 │
│  (RGB, LiDAR, Radar, GNSS, Depth)        │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Autonomous Agent Under Test (ROS/Python)│
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Closed-Loop Control -> Safety Score     │
└──────────────────────────────────────────┘
```

:::

