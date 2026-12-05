# AI for Science & Formal Math (2025) — General

<Badge type="tip" text="1 entries" />

## ESM3: Simulating 500 Million Years of Evolution with a Multimodal Protein Language Model

<Badge type="tip" text="2025" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="opensource model" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Thomas Hayes, Roshan Rao, Halil Akin, Alexander Rives, et al.  
**Tags:** `ESM3` `Protein Design` `Multimodal Bio` `Generative Biology`  
**Link:** [https://doi.org/10.1126/science.ads0018](https://doi.org/10.1126/science.ads0018)

Frontier generative protein model simultaneously reasoning over sequence, 3D atomic structure, and molecular function to design novel fluorescent proteins.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Treats protein sequence, 3D shape, and biological function as unified tokens so scientists can prompt AI to design brand-new functional proteins.
- Core Novelty & Architecture: Masked generative transformer trained across billions of protein tokens and hundreds of millions of predicted 3D structures.
- Empirical Results & Impact: Synthesized a novel green fluorescent protein (esmGFP) sharing only 58% sequence identity with known natural proteins.

**Core Objective**

- Unify protein amino-acid sequence, 3D atomic structure, and molecular function inside a single generative reasoning model.
- Enable programmable de novo design of functional proteins conditioned on partial structural or functional prompts.

**Key Outcomes**

- Trained across billions of protein tokens and hundreds of millions of predicted 3D structures.
- Synthesized a novel functional green fluorescent protein (esmGFP) sharing only 58% sequence identity with known natural proteins.

**Future Scope**

- Scaling multimodal bio generation to protein-ligand, enzyme catalysis, and multi-chain complexes.
- Closed-loop programmable protein optimization guided by automated wet-lab assays.

**Important Concepts**

- Discrete structural tokenization representing 3D backbone geometry alongside sequence tokens.
- Iterative masked generative modeling across joint sequence-structure-function tracks.

**Why Read & Learn**

- Shows how tokenizing 3D structure alongside sequence unlocks programmable biological design.
- Published in Science with open model ecosystem impact.

**Architecture Flow**

```text
[Sequence + 3D Structure + Function Tokens]
           │
           ▼
[Multimodal Masked Generative Transformer]
           │ (Iterative Unmasking & Co-Design)
           ▼
[Novel Protein Sequence & Fold (e.g., esmGFP)]
```

:::

