# AI for Science & Formal Math — Spotlight Concepts

<Badge type="info" text="High-Attention Concepts to Read, Learn & Grow (2026+)" />

Core scientific ML and formal verification mental models—from Pairformer/all-atom diffusion and spherical weather transformers to Lean 4 subgoal RL and crystal equivariance.

## 1. All-Atom Biomolecular Diffusion & pLMs

- Pairformer + Direct Coordinate Diffusion: Replacing rigid frame modules with direct atomic-coordinate diffusion allows unified modeling of proteins, DNA, RNA, and small molecules.
- Multimodal Protein Tokenization (ESM3): Jointly masking and generating amino acid sequences, 3D structural tokens, and functional annotations enables programmable protein design.
- Interface Confidence Metrics (ipTM / pLDDT): Understanding per-atom and chain-interface confidence scores is critical for filtering real binders from hallucinations.
- Sequence-Cluster & Scaffold Validation Splits: Preventing homology leakage ensures ML models generalize to genuinely novel drug targets.
- Coupling Neural Folding with Physics MD: Using short molecular dynamics and free-energy perturbation checks to refine generative candidates.

## 2. Neural Weather & Earth-System Foundation Models

- Multi-Mesh Icosahedral Graphs (GraphCast): Passing messages across multi-resolution spherical meshes avoids polar grid distortions on Earth.
- Spherical Diffusion Ensembles (GenCast): Generating diverse probabilistic rollout trajectories captures tail storm paths that deterministic models blur out.
- 3D Swin Backbones + Perceiver Adapters (Aurora): Handling heterogeneous atmospheric pressures, surface variables, and spatial resolutions inside one Earth model.
- Autoregressive Rollout Stability: Using multi-step rollout losses during training so forecasts stay physically coherent across 10–15 day horizons.
- Reanalysis vs. Operational Assimilation: Understanding ERA5 training data and how neural forecasters initialize from real-time observation analyses.

## 3. Lean 4 Formal Theorem Proving & Subgoal RL

- Dependent Type Theory & Trusted Kernels: Why Lean 4's compact type checker mathematically guarantees every accepted proof step is logically sound.
- Informal-to-Formal Subgoal Decomposition: Using informal chain-of-thought reasoning to propose intermediate `have` lemmas verified individually in Lean 4.
- Compiler-in-the-Loop RL (GRPO / Expert Iteration): Treating Lean compiler pass/fail diagnostics as an exact zero-noise reward signal.
- Autoformalization at Scale: Translating informal mathematical competition and textbook statements into formal Lean 4 training tasks.
- Tactic Search Trees & Proof State Caching: Combining neural tactic policies with best-first search over Lean proof states.

## 4. Equivariant Crystal & Materials Generative Modeling

- SE(3) & Periodic Lattice Equivariance: Respecting rotation, translation, permutation, and periodic unit-cell wrap-around symmetries natively.
- Joint Continuous-Discrete Crystal Diffusion: Simultaneously diffusing continuous fractional atom coordinates, lattice vectors, and discrete element identities.
- Convex Hull Stability (E_hull): Understanding thermodynamic phase stability relative to competing known phases computed via Density Functional Theory (DFT).
- Active Learning with DFT Oracles: Selecting uncertain or promising novel structures for quantum verification to expand training manifolds.
- Universal Neural Interatomic Potentials: Predicting atomic forces and energies rapidly to pre-relax generated crystal candidates.

## 5. Scientific Validation & Uncertainty Hygiene

- Conservation & Symmetry Invariants: Testing neural simulators for mass, energy, momentum conservation, and physical boundary stability.
- Out-of-Distribution Generalization Auditing: Measuring performance drops across novel chemical families, extreme climate anomalies, and unseen theorem domains.
- Multi-Fidelity Surrogate Calibration: Blending fast approximate physics simulations with scarce ground-truth lab measurements cleanly.
- Reproducible Seeds, Environments & FAIR Metadata: Ensuring complex scientific workflows remain inspectable and repeatable across institutions.
- Collaborative Domain Framing: Working tightly with wet-lab biologists, meteorologists, chemists, and mathematicians to formulate meaningful benchmarks.

## 6. How to Build Fluency in AI for Science

- Run Open Scientific Models Locally/Colab: Experiment directly with Lean 4 theorem proving, ESM protein embeddings, or open crystal/weather inference scripts.
- Learn One Domain Vocabulary Deeply: Master thermodynamic stability (E_hull), protein secondary/tertiary bonding, atmospheric pressure levels, or Lean tactic proofs.
- Read Cross-Disciplinary Benchmarks: Follow MiniF2F, PutnamBench, CASP/Docking suites, and WeatherBench 2 to track genuine scientific progress.
- Practice Building Verifier Harnesses: Connect Python ML loops directly to Lean compilers, RDKit chemistry checks, or physical PDE conservation auditors.
- Study Primary Nature / Science / arXiv Methods Sections: The exact architectural breakthroughs live in the coordinate parameterizations and training splits.

