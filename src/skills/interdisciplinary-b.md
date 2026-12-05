# High-Demand Skills & Careers — interdisciplinary (b)

<Badge type="tip" text="1 entries" />

## AI-Assisted Semiconductor EDA, Hardware-Software Co-Design & RTL Verification

<Badge type="info" text="interdisciplinary" /> <Badge type="tip" text="high investment" /> <Badge type="tip" text="interdisciplinary bridge" />

**Tags:** `EDA` `Verilog/RTL` `HW-SW Co-Design` `Chip Architecture`

Co-designing neural network architectures alongside NPU SRAM/bandwidth topologies and applying ML/formal methods to chip placement, timing closure, and RTL verification.

::: details What / Why / How, Q&A & Learning Roadmap
**What**

- Hardware-Software Co-Design: Jointly optimizing tensor tiling, sparsity, quantization, and on-chip SRAM sizing for custom AI accelerators.
- ML for EDA: Applying graph neural networks, RL, and formal verification agents to RTL testbench generation, congestion prediction, and physical floorplanning.

**Why**

- Custom Silicon Boom: Cloud hyperscalers, automotive OEMs, and chip startups invest heavily in custom NPUs and chiplets.
- Verification Bottleneck: Functional verification consumes >50% of chip tape-out schedules, driving intense demand for engineers uniting RTL and AI tooling.

**How**

- Analytical Roofline Modeling: Simulate cycle-level SRAM/DRAM traffic before writing hardware RTL.
- Closed-Loop RTL Verification: Pair LLM/agentic test generation with formal property checkers (SystemVerilog Assertions) and coverage closures.

**Workflow**

```text
[Target Model Ops + Power/Area Budget]
           │
           ▼
[Cycle-Accurate Architecture Simulator]
           │ (Dataflow & SRAM Sizing)
           ▼
[RTL Synthesis (SystemVerilog / Chisel)]
           │
           ▼
[Formal + Coverage-Driven Verification]
           │
           ▼
[Physical Place-and-Route + Timing Signoff]
```

**Q&A**

- **Q: Why does on-chip SRAM capacity dictate AI accelerator efficiency?**  
  A: Fetching weights or KV states from off-chip DRAM/HBM consumes orders of magnitude more energy and latency than local SRAM reads; fitting active tiles on-chip maximizes TOPS/Watt.
- **Q: How do formal methods complement simulation in RTL verification?**  
  A: Simulation tests sampled input traces, whereas formal model checking mathematically proves invariants hold across all reachable hardware states.
- **Q: What is systolic array dataflow?**  
  A: A 2D grid of processing elements passing operands and partial sums rhythmically between neighbors to reuse data locally without repeated register-file accesses.

**Learning Roadmap**

1. Stage 1: Learn computer architecture (caches, pipelining, systolic arrays) and Verilog/SystemVerilog.
2. Stage 2: Explore open-source RTL simulation (Verilator) and open-source ASIC flows (OpenLane).
3. Stage 3: Model NPU memory/compute bottlenecks for quantized matrix workloads.

**Resources**

- [Verilator Open-Source Simulator Docs](https://verilator.org/guide/latest/)
- [MIT Computation Structures (6.004)](https://ocw.mit.edu/)
- [IEEE Solid-State Circuits / DAC](https://www.ieee.org/)

**Credible Sources**

- [IEEE / ACM Design Automation Conference (DAC)](https://dl.acm.org/)
- [U.S. Bureau of Labor Statistics — Computer Hardware Engineers](https://www.bls.gov/ooh/architecture-and-engineering/computer-hardware-engineers.htm)

:::

