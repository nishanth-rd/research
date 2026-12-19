# Weather, Materials & Formal Theorem Proving

Neural Earth-system forecasting, materials discovery, physics surrogates, and Lean 4 formal verification.

<div class="tile-grid">

<article class="tile">
  <h3>Formal Conjectures: Scaling AI-Driven Formal Proof Search and Open Mathematical Benchmarks</h3>
  <div class="pills">
    <span class="pill">Lean 4</span>
    <span class="pill">Formal Proof Search</span>
    <span class="pill">Benchmarks</span>
    <span class="pill">Automated Math</span>
  </div>
  <p>Open repository and formal benchmark standardizing Lean 4 mathematical conjectures to evaluate agentic prove-verify search systems. Unlike informal math problems where models can bluff, Lean 4 mathematically verifies every line of a proof; this benchmark provides open formal conjectures for evaluating AI theorem provers. Structures open-problem conjectures in machine-checked Lean 4 alongside automated proof-search evaluation harnesses. Accelerates reproducible comparison of neuro-symbolic theorem provers across number theory, combinatorics, and analysis.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2605.13171">Read source →</a>
</article>

<article class="tile">
  <h3>Improving the Matrix Multiplication Exponent with Modern Optimization and AlphaEvolve</h3>
  <div class="pills">
    <span class="pill">Matrix Multiplication</span>
    <span class="pill">AlphaEvolve</span>
    <span class="pill">Algorithmic Discovery</span>
    <span class="pill">JAX Optimization</span>
  </div>
  <p>Combines JAX-based gradient optimization with evolutionary LLM coding search (AlphaEvolve) to tighten the asymptotic matrix multiplication exponent upper bound. Uses AI-assisted evolutionary coding alongside gradient optimization to discover tighter algebraic tensor constructions for multiplying huge matrices faster. Couples differentiable JAX optimization of laser-method parameterizations with AlphaEvolve program synthesis over combination-loss objectives.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2608.16884">Read source →</a>
</article>

<article class="tile">
  <h3>Goedel-Prover: A Frontier Model for Open-Source Automated Theorem Proving</h3>
  <div class="pills">
    <span class="pill">Goedel-Prover</span>
    <span class="pill">Lean 4</span>
    <span class="pill">Theorem Proving</span>
    <span class="pill">Open Weights</span>
  </div>
  <p>Open-source automated theorem prover trained by formalizing over a million mathematical statements and iterative expert-iteration proof synthesis. Expands open-source automated math by translating vast libraries of natural-language math problems into machine-checkable Lean 4 training tasks. Combines large-scale statement formalization with iterative proof generation and Lean compiler verification. Surpassed prior open-source provers on MiniF2F and PutnamBench while releasing models, code, and formalized datasets.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2502.07640">Read source →</a>
</article>

<article class="tile">
  <h3>DeepSeek-Prover-V2: Advancing Formal Mathematical Reasoning via RL for Subgoal Decomposition</h3>
  <div class="pills">
    <span class="pill">DeepSeek-Prover</span>
    <span class="pill">Lean 4</span>
    <span class="pill">Subgoal Decomposition</span>
    <span class="pill">Formal Math RL</span>
  </div>
  <p>Bridges informal chain-of-thought reasoning with formal Lean 4 subgoal decomposition trained via large-scale reinforcement learning. Teaches open-weight models to sketch a high-level mathematical proof plan in plain reasoning and then verify every subgoal formally inside Lean 4. Synthesizes cold-start Lean proofs from subgoal decomposition and scales reinforcement learning directly against formal compiler feedback. 9% pass rate on MiniF2F-test and solved 49 problems in PutnamBench with open-weight 671B and 7B releases.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2504.21801">Read source →</a>
</article>

<article class="tile">
  <h3>APOLLO: Automated LLM and Lean Collaboration for Advanced Formal Reasoning</h3>
  <div class="pills">
    <span class="pill">Lean 4</span>
    <span class="pill">Proof Repair</span>
    <span class="pill">Modular Proving</span>
    <span class="pill">Neuro-Symbolic</span>
  </div>
  <p>Modular, model-agnostic agentic pipeline pairing LLMs with the Lean 4 compiler for automated sub-lemma decomposition and iterative syntax/logic proof repair. Rather than asking an AI to write a whole formal proof in one shot, APOLLO uses Lean's compiler errors to isolate broken steps and repair them piece by piece. Orchestrates modular compiler-guided proof slicing, automated lemma extraction, and targeted LLM repair loops without model-specific fine-tuning. Substantially boosts pass rates of general-purpose open and closed LLMs on formal competition mathematics benchmarks in Lean 4.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2505.05758">Read source →</a>
</article>

<article class="tile">
  <h3>AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery</h3>
  <div class="pills">
    <span class="pill">Evolutionary Agent</span>
    <span class="pill">Algorithmic Discovery</span>
    <span class="pill">Automated Evaluation</span>
    <span class="pill">Scientific Coding</span>
  </div>
  <p>Evolutionary LLM coding agent that iteratively mutates, evaluates, and selects entire programs against automated verifiers to discover faster algorithms and infrastructure kernels. Pairs frontier LLMs with an evolutionary program database and automated evaluators so AI can discover brand-new algorithms that beat decades-old human records. Maintains an evolutionary population of candidate codebases, proposing diffs with ensemble LLMs and scoring them with deterministic programmatic evaluators. Discovered a faster algorithm for 4x4 complex matrix multiplication (surpassing Strassen's 1969 bound in 48 scalar multiplications) and improved production datacenter scheduling and TPU kernel efficiency.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2506.13131">Read source →</a>
</article>

<article class="tile">
  <h3>Aurora: A Foundation Model for the Earth System</h3>
  <div class="pills">
    <span class="pill">Earth System</span>
    <span class="pill">Weather AI</span>
    <span class="pill">Air Quality</span>
    <span class="pill">Foundation Model</span>
  </div>
  <p>3B-parameter 3D Swin Transformer trained on over a million hours of geophysical data to forecast weather, ocean waves, tropical cyclones, and air quality. Goes beyond single-purpose weather models by training one unified foundation model that predicts atmospheric storms, ocean waves, and global air pollution in seconds. Uses a flexible Perceiver-style 3D encoder/decoder paired with a 3D Swin Transformer backbone adaptable across heterogeneous resolutions and physical variables. Outperformed operational numerical systems across 10-day forecasts, cyclone track predictions, and air-quality modeling at thousands of times lower compute.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2405.13063">Read source →</a>
</article>

<article class="tile">
  <h3>GenCast: Diffusion-Based Ensemble Forecasting for Medium-Range Weather</h3>
  <div class="pills">
    <span class="pill">GenCast</span>
    <span class="pill">Ensemble Weather</span>
    <span class="pill">Diffusion</span>
    <span class="pill">Climate AI</span>
  </div>
  <p>25-degree resolution in minutes, capturing extreme wind and cyclone uncertainty. Single deterministic forecasts miss rare extreme events; GenCast generates diverse ensembles of plausible future weather trajectories rapidly on single accelerators. Spherical graph transformer conditioned on past atmospheric states inside a denoising diffusion generative process. Beat the world's top operational ensemble forecasting system (ENS) on over 97% of verified targets and extreme-weather metrics.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2312.15796">Read source →</a>
</article>

<article class="tile">
  <h3>GraphCast: Learning Skillful Medium-Range Global Weather Forecasting</h3>
  <div class="pills">
    <span class="pill">GraphCast</span>
    <span class="pill">Graph Neural Networks</span>
    <span class="pill">Global Weather</span>
    <span class="pill">Scientific ML</span>
  </div>
  <p>Multi-mesh icosahedral graph neural network predicting 10-day global weather in under 60 seconds on one accelerator. Demonstrated that learned neural simulators trained on 40 years of reanalysis data can forecast global weather faster and more accurately than supercomputer PDE solvers. Encodes atmospheric grids onto a multi-scale icosahedral mesh hierarchy processed via message-passing graph networks. Outperformed gold-standard HRES numerical forecasts on ~90% of verification targets while running in under one minute.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2212.12794">Read source →</a>
</article>

<article class="tile">
  <h3>GNoME: Scaling Deep Learning for Materials Discovery</h3>
  <div class="pills">
    <span class="pill">GNoME</span>
    <span class="pill">Graph Neural Networks</span>
    <span class="pill">Crystal Stability</span>
    <span class="pill">Materials Science</span>
  </div>
  <p>2 million crystal structures—including 380,000 stable candidates for batteries and electronics. Expanded humanity's catalog of known stable inorganic crystals by nearly an order of magnitude using active-learning graph networks. Combines structural and compositional symmetry-aware pipelines verified iteratively against Density Functional Theory (DFT) calculations. Identified hundreds of thousands of stable materials with over 700 independently verified in laboratory synthesis.</p>
  <a class="tile-link" href="https://doi.org/10.1038/s41586-023-06735-9">Read source →</a>
</article>

</div>
