# AI for Science & Formal Math (2024) — General

<Badge type="tip" text="1 entries" />

## AlphaFold 3: Accurate Structure Prediction of Biomolecular Interactions

<Badge type="tip" text="2024" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Josh Abramson, Jonas Adler, John Jumper, Demis Hassabis, et al.  
**Tags:** `AlphaFold 3` `Diffusion` `Drug Discovery` `Structural Biology`  
**Link:** [https://doi.org/10.1038/s41586-024-07487-w](https://doi.org/10.1038/s41586-024-07487-w)

Unified diffusion-based architecture predicting 3D joint structures of proteins, nucleic acids, small-molecule ligands, ions, and modifications.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Moves beyond predicting single proteins in isolation to modeling how drugs, DNA, RNA, and antibodies physically bind inside living cells.
- Core Novelty & Architecture: Replaces AlphaFold 2's Evoformer/structure module with a Pairformer and a direct atomic-coordinate diffusion model.
- Empirical Results & Impact: Achieved dramatic accuracy gains on protein-ligand and antibody-antigen docking over classical physics-based docking tools.

**Core Objective**

- Predict joint 3D atomic structures across virtually all biomolecular complexes—proteins, DNA, RNA, small-molecule ligands, ions, and chemical modifications.
- Replace residue-specific rigid-frame assumptions with a unified all-atom generative formulation.

**Key Outcomes**

- Achieved substantial accuracy breakthroughs on protein-ligand and antibody-antigen binding compared to classical physics docking tools.
- Reshaped computational structural biology and structure-based drug discovery pipelines.

**Future Scope**

- Modeling dynamic conformational ensembles and binding kinetics rather than static single crystal poses.
- Tighter integration with synthesizability and ADMET optimization in therapeutic pipelines.

**Important Concepts**

- Pairformer trunk reducing MSA reliance in favor of pairwise interaction representations.
- Direct all-atom coordinate diffusion generating 3D atomic positions from noise.

**Why Read & Learn**

- Watershed architectural shift from AlphaFold 2 residue frames to unified all-atom diffusion.
- Foundational reading for computational biology and therapeutic ML.

**Architecture Flow**

```text
[Sequences + Ligands + MSA / Templates]
           │
           ▼
[Pairformer Representation Trunk]
           │ (Single & Pair Embeddings)
           ▼
[All-Atom Coordinate Diffusion Module]
           │
           ▼
[Joint 3D Complex + Confidence (ipTM/pLDDT)]
```

:::

