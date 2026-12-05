# Edge & Micro-Inference (2022) — General

<Badge type="tip" text="1 entries" />

## EdgeML: Machine Learning for Resource-Constrained Edge and IoT Devices

<Badge type="tip" text="2022" /> <Badge type="info" text="top researchers" />

**Authors:** Microsoft Research India  
**Tags:** `EdgeML` `Bonsai` `ProtoNN` `IoT Algorithms`  
**Link:** [https://github.com/microsoft/EdgeML](https://github.com/microsoft/EdgeML)

Algorithms like Bonsai and ProtoNN allowing tree and k-NN inference within 2KB to 16KB of RAM.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Algorithms designed to run on chips so tiny they have only 2 kilobytes of memory (small enough to fit on a smart RFID tag or implantable sensor).
- Core Novelty & Architecture: Non-linear tree classifiers and prototype nearest-neighbor networks with aggressively quantized integer projection vectors.
- Empirical Results & Impact: Delivered 90%+ accuracy on gesture recognition and audio anomaly detection on microcontrollers drawing under 1 milliwatt of power.

**Core Objective**

- Enable accurate machine learning inference on ultra-tiny IoT chips with only 2KB to 16KB of RAM.
- Replace heavy deep neural networks with compact non-linear tree and nearest-neighbor algorithms.

**Key Outcomes**

- Delivers 90%+ accuracy on gesture recognition and audio anomaly detection within 2KB–16KB RAM.
- Runs on microcontrollers drawing under 1 milliwatt of power, suitable for RFID tags and implantable sensors.

**Future Scope**

- Combining Bonsai/ProtoNN ultra-tiny triggers as always-on wake classifiers gating larger downstream MCU models.
- Compiling quantized tree/prototype models directly onto sub-milliwatt analog/digital mixed-signal sensor ASICs.

**Important Concepts**

- Bonsai Sparse Shallow Trees: Learns non-linear decision trees over low-dimensional learned projections fitting in ~2KB RAM.
- ProtoNN Compressed k-NN: Compresses training data into a handful of quantized prototypes and sparse projection matrices.
- Integer Fixed-Point Execution: Runs completely without floating-point hardware units or external memory.

**Why Read & Learn**

- Reminds engineers that not every edge problem needs a transformer—2KB Bonsai trees beat deep nets on sub-milliwatt sensors.
- Essential toolkit for extreme TinyML regimes like smart implants, wearables, and battery-free RFID sensing.

**Architecture Flow**

```text
[Kilobyte-Scale Sensor Stream (2–16KB)]
           │
           ▼
[Low-Dim Quantized Sparse Projection]
           │
           ├──► [Bonsai Shallow Decision Tree]
           └──► [ProtoNN Prototype Distance]
           │
           ▼
[>90% Accuracy Under 1 Milliwatt]
```

:::

