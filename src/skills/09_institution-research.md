# High-Demand Skills & Careers — institution-research

`5 entries`

## HPC Supercomputing, MPI/Slurm & Large-Scale Scientific AI (SciML)

`institution-research` `research critical` `high investment`

**Tags:** `HPC` `Slurm/MPI` `SciML` `Parallel I/O`

Operating exascale/petascale supercomputers with Slurm, MPI, parallel HDF5/Zarr I/O, and physics-informed neural operators for national science missions.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Supercomputing Engineering: Orchestrating thousands of GPUs/CPUs on national lab clusters using Slurm, MPI, singularity/apptainer containers, and Lustre/GPFS parallel filesystems.
- Scientific Foundation Models: Training Fourier Neural Operators, climate models, fusion plasma surrogates, and molecular dynamics engines at scale.

**Why**

- National & Sovereign Investment: Governments and national research laboratories fund massive exascale AI-for-science initiatives across climate, energy, and materials.
- I/O & Scaling Complexity: Naive cloud scripts stall parallel filesystems on supercomputers unless engineered for striped I/O and MPI collectives.

**How**

- Parallel Filesystem Hygiene: Avoid millions of tiny files on Lustre; pack trajectories into sharded WebDataset, Zarr, or HDF5 containers.
- Mixed-Precision Physics Validation: Verify conservation laws (mass, energy, momentum) alongside MSE loss.

**Workflow**

```text
[Scientific PDE / Simulation Dataset]
           │
           ▼
[Sharded Zarr / HDF5 on Parallel Lustre]
           │
           ▼
[Apptainer + Slurm Job Allocation]
           │
           ▼
[MPI + PyTorch Multi-Node Operator Training]
           │
           ▼
[Physical Conservation & Uncertainty Audit]
```

**Q&A**

- **Q: Why do millions of tiny training files cripple national lab Lustre filesystems?**  
  A: Parallel filesystems separate metadata servers (MDS) from object storage; opening millions of small files overwhelms metadata locks, whereas large sharded archives stream cleanly.
- **Q: What is a Neural Operator (like FNO) compared to a standard CNN?**  
  A: Neural operators learn mappings between infinite-dimensional function spaces, allowing trained PDE surrogates to evaluate across different spatial grid resolutions.
- **Q: Why use Apptainer/Singularity instead of Docker on HPC clusters?**  
  A: Apptainer runs unprivileged single-file container images natively inside Slurm MPI jobs without requiring root daemon privileges.

**Learning Roadmap**

1. Stage 1: Learn Linux shell scripting, Slurm job submission, and MPI collective concepts.
2. Stage 2: Pack scientific datasets into Zarr/HDF5 and train a Fourier Neural Operator in PyTorch.
3. Stage 3: Profile multi-node scaling efficiency and parallel I/O throughput.

**Resources**

- [Slurm Workload Manager Docs](https://slurm.schedmd.com/documentation.html)
- [Zarr Cloud-Native Array Storage](https://zarr.readthedocs.io/en/stable/)
- [MIT Scientific Computing & SciML](https://ocw.mit.edu/)

**Credible Sources**

- [ACM / IEEE Supercomputing (SC)](https://dl.acm.org/)
- [U.S. Department of Energy / National Lab AI Initiatives](https://www.energy.gov/)

</details>

## Confidential Computing (CPU/GPU TEEs), Federated Learning & Differential Privacy

`institution-research` `research critical` `corporate core` `high investment`

**Tags:** `Confidential AI` `GPU TEE` `Federated Learning` `Differential Privacy`

Enabling sovereign, clinical, and multi-institution collaboration on sensitive data using hardware-encrypted GPU enclaves, cryptographic attestation, and formal privacy budgets.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Hardware Confidential AI: Isolating model weights and prompts inside encrypted CPU (SEV-SNP/TDX) and GPU Trusted Execution Environments with remote cryptographic attestation.
- Formal Privacy Math: Training cross-institution models via Federated Averaging and Differentially Private SGD (DP-SGD) with rigorous epsilon-delta accounting.

**Why**

- Unlocks Siloed High-Value Data: Hospitals, defense labs, and banks cannot pool raw records centrally; confidential compute enables compliant collaborative AI.
- Sovereign & Regulatory Mandate: National research networks require provable guarantees against cloud operator snooping or training-data memorization.

**How**

- Remote Attestation First: Verify signed hardware measurement quotes via an independent verifier before provisioning decryption keys.
- Bounce-Buffer Optimization: Minimize encrypted PCIe host-to-device copy overhead to preserve near-native GPU throughput.

**Workflow**

```text
[Client / Hospital Sensitive Payload]
           │
           ▼
[Verify Hardware TEE Attestation Quote]
           │ (valid signature)
           ▼
[Encrypted Channel -> CPU/GPU TEE Enclave]
           │
           ▼
[Isolated Inference / DP-SGD Aggregation]
           │
           ▼
[Encrypted Response (Zero Host Visibility)]
```

**Q&A**

- **Q: What threat does a GPU Trusted Execution Environment protect against that TLS alone cannot?**  
  A: TLS encrypts data in transit, whereas a TEE encrypts memory in use—protecting weights and prompts even from a compromised cloud hypervisor or host OS administrator.
- **Q: Why does federated learning alone not guarantee privacy without differential privacy?**  
  A: Raw gradient updates shared across rounds can still leak training samples via gradient-inversion attacks unless bounded and noised via Differential Privacy.
- **Q: What is the role of the privacy budget epsilon in DP-SGD?**  
  A: Epsilon bounds the maximum statistical distinguishability caused by adding or removing any single individual's record from the training dataset.

**Learning Roadmap**

1. Stage 1: Study threat models, public-key attestation, and Differential Privacy definitions.
2. Stage 2: Train a differentially private classifier with Opacus (PyTorch DP) and track epsilon-accuracy trade-offs.
3. Stage 3: Explore Confidential Computing Consortium architectures for CPU+GPU enclaves.

**Resources**

- [Confidential Computing Consortium](https://confidentialcomputing.io/)
- [Opacus PyTorch Differential Privacy](https://opacus.ai/)
- [NIST Privacy Framework](https://www.nist.gov/privacy-framework)

**Credible Sources**

- [Linux Foundation — Confidential Computing Consortium](https://confidentialcomputing.io/)
- [NIST — Privacy & Cryptographic Standards](https://www.nist.gov/privacy-framework)

</details>

## FAIR Scientific Data Curation, Multimodal Provenance & Benchmark Curation

`institution-research` `research critical` `interdisciplinary bridge`

**Tags:** `FAIR Data` `Provenance` `Metadata Schemas` `Dataset Engineering`

Structuring petabyte-scale experimental, geospatial, and clinical repositories with persistent identifiers, schema validation, and contamination-audited curation pipelines.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- FAIR Principles in Practice: Engineering datasets that are Findable, Accessible, Interoperable, and Reusable across multi-decade institutional archives.
- Curation & Deduplication: Applying MinHash/LSH deduplication, quality filtering, license verification, and rich Croissant/Datasheets metadata.

**Why**

- Data Quality Dominates Foundation Scaling: Research institutions recognize that curated, provenance-tracked scientific datasets drive breakthroughs more reliably than noisy scrapes.
- Mandatory Grant Requirement: Major public science agencies require machine-actionable data management plans and reproducible metadata.

**How**

- Machine-Readable Metadata: Emit standardized JSON-LD/Croissant manifests alongside versioned checksums.
- Automated Quality Gates: Validate physical units, missingness invariants, and schema conformance before publishing dataset releases.

**Workflow**

```text
[Raw Instrument / Sensor / Lab Output]
           │
           ▼
[Unit & Schema Validation + Anonymization]
           │
           ▼
[Deduplication & Contamination Audit]
           │
           ▼
[FAIR Metadata (Croissant / DOI) + Checksums]
           │
           ▼
[Reproducible Institutional Archive]
```

**Q&A**

- **Q: What do the four letters in FAIR scientific data stand for?**  
  A: Findable (persistent IDs & rich metadata), Accessible (standard open retrieval protocols), Interoperable (shared vocabularies/formats), and Reusable (clear licensing and provenance).
- **Q: Why does near-duplicate data hurt foundation model training?**  
  A: Duplicate samples waste compute, bias gradient updates, increase verbatim memorization risks, and distort validation metrics.
- **Q: What is the Croissant metadata standard?**  
  A: An MLCommons-backed JSON-LD schema standardizing how ML datasets describe files, splits, fields, and provenance across repositories.

**Learning Roadmap**

1. Stage 1: Learn JSON Schema, Parquet/Zarr metadata conventions, and Datasheets for Datasets.
2. Stage 2: Build a MinHash deduplication and quality-filtering pipeline in Python/Polars.
3. Stage 3: Package a clean open dataset with Croissant metadata and automated validation checks.

**Resources**

- [MLCommons Croissant Metadata Spec](https://mlcommons.org/working-groups/data/croissant/)
- [GO FAIR Principles Reference](https://www.go-fair.org/fair-principles/)
- [Polars DataFrame Documentation](https://docs.pola.rs/)

**Credible Sources**

- [GO FAIR & Nature Scientific Data](https://www.go-fair.org/fair-principles/)
- [MLCommons — DataPerf & Croissant](https://mlcommons.org/working-groups/data/croissant/)

</details>

---

## AI Metrology, Standards Testing & Safety Certification Engineering

`institution-research` `research critical` `corporate core`

**Tags:** `AI Standards` `Safety Certification` `ISO/IEC 42001` `Assurance Cases`

Designing quantitative test protocols, safety assurance cases, and standardized evaluation suites for autonomous, medical, and high-risk institutional AI systems.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Engineering Assurance Cases: Structuring traceable claims, evidence, and stress-test bounds (e.g., ISO 26262 / UL 4600 for AVs, FDA SaMD for clinical AI).
- Metrology & Measurement Science: Quantifying measurement uncertainty, out-of-distribution failure boundaries, and repeatable red-team testbeds.

**Why**

- Gatekeeper to Physical & Clinical Deployment: Autonomous vehicles, medical devices, and aviation systems cannot legally ship without auditable safety assurance.
- Growing Institutional Authority: National standards institutes and accredited testing labs recruit engineers bridging ML metrics with safety engineering.

**How**

- Goal Structuring Notation (GSN): Link high-level safety claims down to concrete simulation coverage, hardware redundancy, and monitor evidence.
- OOD Stress Matrices: Test systems systematically across adversarial corruptions, subgroup slices, and hardware faults.

**Workflow**

```text
[High-Risk System Safety Requirements]
           │
           ▼
[Hazard Analysis & OOD Failure Modes]
           │
           ▼
[Quantitative Testbed & Stress Matrix]
           │
           ▼
[Traceable Assurance Case (GSN Evidence)]
           │
           ▼
[Regulatory / Institutional Sign-Off + Audit]
```

**Q&A**

- **Q: Why is overall average accuracy insufficient for certifying medical or automotive AI?**  
  A: Aggregate accuracy hides catastrophic tail failures in rare weather, underrepresented clinical subgroups, or out-of-distribution edge scenarios.
- **Q: What is a safety assurance case?**  
  A: A structured, evidence-backed argument demonstrating that a system is acceptably safe for a specific operational design domain (ODD).
- **Q: What is an Operational Design Domain (ODD)?**  
  A: The explicit set of environmental, geographic, time-of-day, and operational conditions under which an autonomous system is validated to operate safely.

**Learning Roadmap**

1. Stage 1: Study NIST AI RMF, FDA Good Machine Learning Practice (GMLP), and Operational Design Domains.
2. Stage 2: Practice slice-based error analysis and calibration testing on benchmark datasets.
3. Stage 3: Draft a Goal Structuring Notation assurance argument backed by reproducible test evidence.

**Resources**

- [NIST Trustworthy & Responsible AI Center](https://www.nist.gov/itl/ai-risk-management-framework)
- [FDA AI/ML Medical Device GMLP](https://www.fda.gov/medical-devices/software-medical-device-samd/good-machine-learning-practice-medical-device-development-guiding-principles)
- [IEEE Standards Association (AI)](https://standards.ieee.org/)

**Credible Sources**

- [NIST & U.S. FDA GMLP Guiding Principles](https://www.fda.gov/medical-devices/software-medical-device-samd/good-machine-learning-practice-medical-device-development-guiding-principles)
- [IEEE Standards Association](https://standards.ieee.org/)

</details>

## Self-Driving Laboratories, Bayesian Optimization & Active Experimental Design

`institution-research` `research critical` `interdisciplinary bridge` `high investment`

**Tags:** `Self-Driving Labs` `Bayesian Opt` `Active Learning` `Materials AI`

Closing the loop between Gaussian-process / neural uncertainty models, robotic liquid handlers/synthesis rigs, and active experimental selection in national materials and bio labs.

<details><summary>What / Why / How, Q&A & Learning Roadmap</summary>
**What**

- Sequential Decision Science: Selecting the next high-value experiment using Expected Improvement, Upper Confidence Bound, or multi-fidelity Bayesian optimization.
- Lab Orchestration Software: Integrating automated characterization sensors, robotic synthesis hardware, and real-time stopping criteria.

**Why**

- 10–50x Experimental Acceleration: National materials, battery, and catalyst labs use closed-loop active optimization to explore vast chemical spaces on tiny experimental budgets.
- Bridge Between ML & Physical Instrumentation: Combines probabilistic ML with lab automation APIs and real-time diagnostics.

**How**

- Multi-Fidelity Surrogates: Screen thousands of cheap DFT/simulation candidates before dispatching expensive physical robot synthesis runs.
- Uncertainty-Aware Acquisition: Balance exploration of unknown crystal regions against exploitation of top-performing compositions.

**Workflow**

```text
[Candidate Design Space + Prior Data]
           │
           ▼
[Probabilistic Surrogate (GP / Ensemble)]
           │ (Mean + Uncertainty)
           ▼
[Acquisition Function (EI / Batch Thompson)]
           │
           ▼
[Automated Lab Synthesis & Measurement]
           │
           ▼
[Update Surrogate -> Next Experiment]
```

**Q&A**

- **Q: Why does Bayesian Optimization excel in physical laboratories over standard deep RL?**  
  A: Physical synthesis trials are expensive (dozens to hundreds of samples, not millions); Gaussian processes and calibrated surrogates explicitly model uncertainty in low-data regimes.
- **Q: How does multi-fidelity optimization save wet-lab cost?**  
  A: It correlates fast approximate simulations with slow ground-truth experiments so physical rigs run only on candidates likely to improve the Pareto frontier.
- **Q: What happens when lab instruments output noisy or failed measurements?**  
  A: Heteroscedastic noise modeling and automated anomaly gating prevent bad sensor readings from poisoning the surrogate acquisition loop.

**Learning Roadmap**

1. Stage 1: Master Gaussian Processes, uncertainty quantification, and acquisition functions (EI, UCB).
2. Stage 2: Run multi-objective Bayesian optimization experiments with BoTorch.
3. Stage 3: Build a simulated noisy physical-measurement loop with batch acquisition and stopping criteria.

**Resources**

- [BoTorch Bayesian Optimization Docs](https://botorch.org/)
- [Gaussian Processes for Machine Learning](https://gaussianprocess.org/gpml/)
- [Nature Computational Science](https://www.nature.com/natcomputsci/)

**Credible Sources**

- [Nature / Materials Research Society](https://www.nature.com/natcomputsci/)
- [National Labs Autonomous Discovery Programs](https://www.energy.gov/)

</details>
