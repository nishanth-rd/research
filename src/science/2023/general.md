# AI for Science & Formal Math (2023) — General

<Badge type="tip" text="1 entries" />

## GNoME: Scaling Deep Learning for Materials Discovery

<Badge type="tip" text="2023" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" />

**Authors:** Amil Merchant, Simon Batzner, Samuel S. Schoenholz, Ekin Dogus Cubuk, et al.  
**Tags:** `GNoME` `Graph Neural Networks` `Crystal Stability` `Materials Science`  
**Link:** [https://doi.org/10.1038/s41586-023-06735-9](https://doi.org/10.1038/s41586-023-06735-9)

Active-learning graph neural networks discovered 2.2 million crystal structures—including 380,000 stable candidates for batteries and electronics.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Expanded humanity's catalog of known stable inorganic crystals by nearly an order of magnitude using active-learning graph networks.
- Core Novelty & Architecture: Combines structural and compositional symmetry-aware pipelines verified iteratively against Density Functional Theory (DFT) calculations.
- Empirical Results & Impact: Identified hundreds of thousands of stable materials with over 700 independently verified in laboratory synthesis.

**Core Objective**

- Scale computational discovery of thermodynamically stable inorganic crystals using graph neural networks and active learning.
- Validate predicted convex-hull stability rigorously via Density Functional Theory (DFT).

**Key Outcomes**

- Discovered 2.2 million crystal structures including 380,000 stable candidates, with over 700 independently verified in labs.
- Produced universal graph interatomic potentials alongside the expanded crystal catalog.

**Future Scope**

- Predicting kinetic synthesizability and defect tolerances alongside zero-Kelvin hull stability.
- Pairing open crystal databases with automated robotic synthesis laboratories.

**Important Concepts**

- Structural + compositional crystal candidate pipelines feeding symmetry-aware GNNs.
- Active learning loop coupled directly to high-throughput DFT relaxation.

**Why Read & Learn**

- Landmark demonstration of active learning + physics oracles scaling scientific discovery.
- Explains how graph networks filter astronomical combinatorial search spaces.

**Architecture Flow**

```text
[Structural / Compositional Crystal Candidates]
           │
           ▼
[GNN Energy & Stability Filter]
           │ (Active Learning Selection)
           ▼
[DFT Quantum Calculation Oracle]
           │
           ▼
[380K+ Stable Crystals + Interatomic Potentials]
```

:::

