# Evaluations, Testing & Reliability

Benchmark design, automated eval harnesses, observability, and quality gates for AI-assisted software systems.

<div class="tile-grid">

<article class="tile">
  <h3>Automating Invariant Generation for Formal Verification with Large Language Models</h3>
  <div class="pills">
    <span class="pill">Inductive Assertions</span>
    <span class="pill">Formal Verification</span>
    <span class="pill">Dafny</span>
    <span class="pill">SMT Solvers</span>
  </div>
  <p>Generating loop invariants and post-conditions in Dafny and Lean 4 using chain-of-thought code synthesis. Formally proving that code contains no bugs requires writing difficult mathematical invariants. LLMs fine-tuned on verification proofs generate these invariants automatically. Formulates loop invariant generation as prompt-guided inductive synthesis, evaluating candidate invariants through automated SMT solver verifiers.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2404.11985">Read source →</a>
</article>

<article class="tile">
  <h3>Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena</h3>
  <div class="pills">
    <span class="pill">Continuous Evals</span>
    <span class="pill">MT-Bench</span>
    <span class="pill">Chatbot Arena</span>
    <span class="pill">Model Upgrades</span>
  </div>
  <p>Establishing quantitative confidence bounds and regression barriers in CI pipelines for prompt and model upgrades. Changing a prompt or upgrading a model backend often silently breaks subtle customer use cases. Continuous Evals execute statistical benchmarks on every commit. Formalized automated LLM-as-a-Judge evaluation protocols, quantifying agreement rates with human experts and establishing statistical drift bounds.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2306.05685">Read source →</a>
</article>

<article class="tile">
  <h3>Clover: Closed-Loop Verifiable Code Generation with Formal Invariant Checking</h3>
  <div class="pills">
    <span class="pill">Neuro-Symbolic</span>
    <span class="pill">Formal Methods</span>
    <span class="pill">Dafny</span>
    <span class="pill">Closed-Loop Verification</span>
  </div>
  <p>Coupling neural code generation with Dafny formal verification engines to mathematically prove safety invariants on generated enterprise code. Neural models can write fast code but cannot guarantee that it won't crash or violate security policies. Clover feeds LLM-generated code into formal verification engines to mathematically prove safety. Combines code generation, docstring generation, and formal specification synthesis in a closed-loop consistency-checking triangle with Dafny.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2310.17807">Read source →</a>
</article>

<article class="tile">
  <h3>Evaluation-Driven Development (EDD): The Modern Replacement for Static Unit Tests</h3>
  <div class="pills">
    <span class="pill">EDD</span>
    <span class="pill">Evals</span>
    <span class="pill">Benchmarking</span>
    <span class="pill">Continuous Integration</span>
  </div>
  <p>Establishes quantitative evaluation suites (Evals) as the prerequisite CI/CD barrier for production probabilistic AI systems. 2 + 2 = 4). But AI models give slightly different answers every time. Eval-Driven Development measures accuracy, latency, and safety over thousands of test cases before code is allowed into production.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2411.15594">Read source →</a>
</article>

<article class="tile">
  <h3>Scaling Test-Time Compute for Complex Code Generation and Algorithmic Reasoning</h3>
  <div class="pills">
    <span class="pill">Test-Time Compute</span>
    <span class="pill">MCTS</span>
    <span class="pill">Algorithm Reasoning</span>
    <span class="pill">Inference Scaling</span>
  </div>
  <p>Monte Carlo Tree Search (MCTS) and verifier-guided rollouts dramatically boosting pass rates on competitive algorithmic problems. Instead of picking the first code an AI writes, the system explores dozens of algorithmic possibilities, runs unit test verifiers, and iteratively refines the best approach. Applies reward models trained on execution traces to guide search trees toward mathematically sound algorithmic implementations. Boosted competitive programming problem resolution from 38% to 74% on complex Olympiad-level benchmark sets without changing model parameters.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2410.02536">Read source →</a>
</article>

<article class="tile">
  <h3>TransCoder: Unsupervised Translation of Programming Languages</h3>
  <div class="pills">
    <span class="pill">TransCoder</span>
    <span class="pill">Code Translation</span>
    <span class="pill">Unsupervised Learning</span>
    <span class="pill">Legacy Modernization</span>
  </div>
  <p>Automated translation of legacy enterprise codebases into modular cloud-native microservices without parallel training data. Large enterprises run mission-critical legacy code that needs modernization. TransCoder proved that neural translation can convert code between C++, Java, and Python without parallel training data. Employs unsupervised machine translation, cross-lingual masked language modeling, and automated unit-test back-translation.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2006.03511">Read source →</a>
</article>

<article class="tile">
  <h3>Large Language Models are Few-Shot Testers: Exploring LLM-Based Test Generation</h3>
  <div class="pills">
    <span class="pill">Test Generation</span>
    <span class="pill">Few-Shot Testers</span>
    <span class="pill">Branch Coverage</span>
    <span class="pill">ICSE</span>
  </div>
  <p>Synthesizing property-based and differential unit tests that uncover edge-case memory leaks and boundary errors. Developers often write unit tests that only verify obvious happy paths. Generative models analyze function signatures and synthesize edge-case assertions to fuzz corner cases. Demonstrates that few-shot prompt conditioning on project conventions produces readable, idiomatic unit tests with high branch coverage.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2209.11515">Read source →</a>
</article>

<article class="tile">
  <h3>OctoPack: Instruction Tuning Code Large Language Models on Git Commits</h3>
  <div class="pills">
    <span class="pill">OctoPack</span>
    <span class="pill">CommitPack</span>
    <span class="pill">Instruction Tuning</span>
    <span class="pill">Open Source Code</span>
  </div>
  <p>Training models directly on 4 Terabytes of curated Git commit messages and code diffs across hundreds of programming languages. Instead of training AI only on static code files, OctoPack trains models on real Git commit messages and code diffs, teaching the AI how humans modify software. Curated CommitPack, a 4TB dataset of git commits across 350 programming languages, turning diffs into natural instruction-tuning pairs. Established OctoCoder, which surpassed existing open models on HumanEvalPack across Python, JavaScript, Java, C++, and Rust.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2308.07103">Read source →</a>
</article>

<article class="tile">
  <h3>ChipNeMo: Domain-Adapted LLMs for Chip Design and Silicon Engineering</h3>
  <div class="pills">
    <span class="pill">ChipNeMo</span>
    <span class="pill">EDA Automation</span>
    <span class="pill">Verilog Generation</span>
    <span class="pill">Hardware Co-Design</span>
  </div>
  <p>Domain-adapted models automating chip engineering tasks, including Verilog bug analysis and timing constraint scripting. Designing computer chips involves millions of lines of hardware code (Verilog) and complex scripts. ChipNeMo showed that specialized AI models trained on internal chip blueprints can dramatically speed up hardware engineering. Combines domain-adaptive pre-training on proprietary chip design data with retrieval-augmented generation (RAG) and domain-specific fine-tuning.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2311.00164">Read source →</a>
</article>

<article class="tile">
  <h3>Self-Refine: Iterative Refinement with Self-Feedback for Automated Code Generation</h3>
  <div class="pills">
    <span class="pill">Self-Refine</span>
    <span class="pill">Iterative Refinement</span>
    <span class="pill">Self-Feedback</span>
    <span class="pill">Prompting</span>
  </div>
  <p>A single LLM acting as generator, critique, and refiner to iteratively improve code quality without extra training. Humans rarely write perfect code on the first draft; they write, review, and polish. Self-Refine instructs the model to inspect its own code, point out errors, and rewrite it. Demonstrates that self-critique prompting consistently improves task performance across code generation, math reasoning, and readability tasks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2303.17651">Read source →</a>
</article>

<article class="tile">
  <h3>Gorilla: Large Language Model Connected with Massive APIs for Tool Invocation</h3>
  <div class="pills">
    <span class="pill">Gorilla</span>
    <span class="pill">API Invocation</span>
    <span class="pill">Tool Use</span>
    <span class="pill">Retriever-Aware</span>
  </div>
  <p>Fine-tuning models on massive API documentation to eliminate hallucinated function arguments and invalid endpoints. Standard AI models frequently invent fake function names or invalid arguments when calling external APIs. Gorilla was specifically trained to read API documentation and call APIs accurately. Introduces retriever-aware training on TorchHub, HuggingFace, and TensorHub API collections, evaluating accuracy with AST sub-tree matching.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2305.15334">Read source →</a>
</article>

<article class="tile">
  <h3>Retrieval-Augmented Code Generation in Multi-Repository Monorepos</h3>
  <div class="pills">
    <span class="pill">RAG</span>
    <span class="pill">Code Retrieval</span>
    <span class="pill">Vector Embeddings</span>
    <span class="pill">Monorepo</span>
  </div>
  <p>Chunking codebases by semantic AST nodes rather than fixed token lengths to feed optimal context into LLMs. Traditional document retrieval cuts text at arbitrary word limits, which breaks code functions in half. AST-aware chunking indexes full classes, functions, and docstrings as coherent units. Introduces syntax-guided embedding indexers that preserve parent class definitions and interface types in retrieval headers.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2307.03172">Read source →</a>
</article>

<article class="tile">
  <h3>A Systematic Evaluation of Large Language Models of Code Across Multiple Programming Languages (PolyCoder)</h3>
  <div class="pills">
    <span class="pill">PolyCoder</span>
    <span class="pill">Multi-Language</span>
    <span class="pill">C/C++</span>
    <span class="pill">Open Code Model</span>
  </div>
  <p>7B parameter models trained across 12 programming languages, outperforming Codex on C. Evaluated how well code models understand languages beyond Python, training an open model on 249 GB of code across 12 languages. First systematic cross-linguistic study highlighting that models specialized in systems languages (like C) can outperform larger generalist models on low-level tasks. Showed that PolyCoder surpassed OpenAI Codex in C language perplexity, emphasizing the importance of diverse open code training data.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2202.13169">Read source →</a>
</article>

<article class="tile">
  <h3>SantaCoder: Don't Reach for the Stars! Open Models for Code</h3>
  <div class="pills">
    <span class="pill">SantaCoder</span>
    <span class="pill">BigCode</span>
    <span class="pill">Permissive Data</span>
    <span class="pill">Code Infilling</span>
  </div>
  <p>1B parameter open model trained exclusively on permissively licensed Python, Java, and JavaScript repositories. Demonstrated that a small, highly curated 1-billion parameter model trained on clean, permissively licensed code could beat models three times its size. Enforced rigorous deduplication, Personally Identifiable Information (PII) redaction, and strict open-license filtering. Proved that data quality and deduplication matter more than raw parameter count in code synthesis models.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2301.03988">Read source →</a>
</article>

<article class="tile">
  <h3>CodeXGLUE: A Machine Learning Benchmark Dataset for Code Understanding and Generation</h3>
  <div class="pills">
    <span class="pill">CodeXGLUE</span>
    <span class="pill">Benchmark Dataset</span>
    <span class="pill">Code Understanding</span>
    <span class="pill">Docstring Generation</span>
  </div>
  <p>Benchmarking bidirectional translation between natural language developer intent and concrete API code across 14 software engineering tasks. Code generation isn't just writing code; it requires translating human intent into code and vice-versa. CodeXGLUE defined how the world benchmarks code understanding and generation. Formulated 14 sub-tasks across 10 programming languages, standardizing benchmarks for code completion, translation, summarization, and defect detection.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2102.04664">Read source →</a>
</article>

<article class="tile">
  <h3>CodeRL: Mastering Code Generation through Pretrained Models and Deep Reinforcement Learning</h3>
  <div class="pills">
    <span class="pill">CodeRL</span>
    <span class="pill">Reinforcement Learning</span>
    <span class="pill">Actor-Critic</span>
    <span class="pill">Unit Testing</span>
  </div>
  <p>Treating code generation as an actor-critic RL problem guided by unit test execution signals. Traditional code models generate code purely by predicting the next word. CodeRL treats unit test pass/fail results as reinforcement rewards to guide the model. Employs an actor network for program generation and a critic network to predict functional correctness before execution.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2207.01780">Read source →</a>
</article>

<article class="tile">
  <h3>Program Synthesis with Large Language Models: Survey and Benchmarks</h3>
  <div class="pills">
    <span class="pill">Program Synthesis</span>
    <span class="pill">MBPP Benchmark</span>
    <span class="pill">Few-Shot</span>
    <span class="pill">Google Research</span>
  </div>
  <p>Introduced the Mostly Basic Python Problems (MBPP) benchmark and analyzed scaling laws for program synthesis. Google researchers created MBPP, a suite of 974 short crowd-sourced Python programming problems, to evaluate how code generation improves with model size. Explored dialogue-based specification, scratchpad execution tracing, and few-shot program synthesis scaling laws. Showed that model scale and few-shot prompting predict code synthesis performance following clean power laws, establishing MBPP as an industry-standard benchmark.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2108.07732">Read source →</a>
</article>

</div>
