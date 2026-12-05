# High-Demand Skills & Careers — institution-research (b)

<Badge type="tip" text="2 entries" />

## AI Metrology, Standards Testing & Safety Certification Engineering

<Badge type="info" text="institution-research" /> <Badge type="tip" text="research critical" /> <Badge type="tip" text="corporate core" />

**Tags:** `AI Standards` `Safety Certification` `ISO/IEC 42001` `Assurance Cases`

Designing quantitative test protocols, safety assurance cases, and standardized evaluation suites for autonomous, medical, and high-risk institutional AI systems.

::: details What / Why / How, Q&A & Learning Roadmap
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

:::

## Self-Driving Laboratories, Bayesian Optimization & Active Experimental Design

<Badge type="info" text="institution-research" /> <Badge type="tip" text="research critical" /> <Badge type="tip" text="interdisciplinary bridge" /> <Badge type="tip" text="high investment" />

**Tags:** `Self-Driving Labs` `Bayesian Opt` `Active Learning` `Materials AI`

Closing the loop between Gaussian-process / neural uncertainty models, robotic liquid handlers/synthesis rigs, and active experimental selection in national materials and bio labs.

::: details What / Why / How, Q&A & Learning Roadmap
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

:::

