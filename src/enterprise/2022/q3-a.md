# AI-Driven Engineering (2022) — Q3 (a)

<Badge type="tip" text="4 entries" />

## Evaluating Large Language Models Trained on Code (OpenAI Codex)

<Badge type="tip" text="2022" /> <Badge type="info" text="Recommended" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** Mark Chen, Jerry Tworek, Heewoo Jun, et al. (OpenAI)  
**Tags:** `Codex` `HumanEval` `Docstring-to-Code` `Functional Correctness`  
**Link:** [https://arxiv.org/abs/2107.03374](https://arxiv.org/abs/2107.03374)

Introduced OpenAI Codex and the HumanEval benchmark, inaugurating the modern era of automated code generation.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: The landmark scientific paper that introduced the AI engine behind the original GitHub Copilot and defined how the world tests AI coding abilities.
- Core Novelty: Formulated the pass@k metric for code functional correctness, replacing traditional text similarity metrics (like BLEU) with real program execution.
- Empirical Results & Impact: The founding scientific document that launched the entire modern AI developer tools industry.

**Core Objective**

- Execution-Based Code Evaluation: Replace flawed text-similarity metrics like BLEU with real unit-test execution for evaluating generated programs.
- Docstring-to-Code Synthesis: Measure functional correctness of Python functions synthesized directly from natural-language docstrings.

**Key Outcomes**

- Industry Founding Milestone: Introduced the AI engine behind the original GitHub Copilot and launched the modern AI developer tools industry.
- pass@k Standard: Formulated the unbiased pass@k functional correctness metric adopted universally across code LLM evaluation.

**Future Scope**

- Repository-Scale pass@k: Extending functional correctness metrics from isolated single-file functions to multi-service spec compliance.
- Non-Functional pass@k Gates: Augmenting correctness with latency, memory, and CWE security checks inside pass@k.

**Important Concepts**

- pass@k Metric: Probability that at least one of k generated code samples passes all hidden unit tests.
- HumanEval Benchmark: Hand-crafted suite of 164 original Python programming problems preventing training-set memorization.
- Functional Equivalence Testing: Judging code purely by execution behavior rather than surface token matching.

**Why Read & Learn**

- Foundational Literacy: Every code benchmark paper since 2021 builds on or contrasts against HumanEval and pass@k.
- Metric Design Lesson: Classic example of why domain-native execution metrics unlock rapid scientific progress.

**Architecture Flow**

```text
[Function Signature + Docstring Prompt]
           │
           ▼
[Codex Generates k Candidate Functions]
           │
           ▼
[Execute Hidden Unit Test Harness]
           │
           ▼
[Compute Unbiased pass@k Correctness]
```

:::

## CodeRL: Mastering Code Generation through Pretrained Models and Deep Reinforcement Learning

<Badge type="tip" text="2022" /> <Badge type="info" text="top researchers" />

**Authors:** Hung Le, Yue Wang, Akhilesh Deepak Gotmare, Silvio Savarese, Steven C.H. Hoi (Salesforce Research)  
**Tags:** `CodeRL` `Reinforcement Learning` `Actor-Critic` `Unit Testing`  
**Link:** [https://arxiv.org/abs/2207.01780](https://arxiv.org/abs/2207.01780)

Treating code generation as an actor-critic RL problem guided by unit test execution signals.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Traditional code models generate code purely by predicting the next word. CodeRL treats unit test pass/fail results as reinforcement rewards to guide the model.
- Core Novelty: Employs an actor network for program generation and a critic network to predict functional correctness before execution.
- Empirical Results & Impact: Achieved new state-of-the-art results on APPS benchmark, demonstrating that execution feedback is far superior to next-token prediction alone.

**Core Objective**

- Execution-Guided Reinforcement Learning: Train code generators using unit-test compiler and runtime outcomes as RL rewards rather than next-token loss alone.
- Critic-Assisted Repair: Predict functional correctness via a critic network to guide test-time program refinement.

**Key Outcomes**

- APPS Benchmark SOTA: Achieved state-of-the-art results on the APPS benchmark in its era.
- Beyond Next-Token Prediction: Demonstrated that execution feedback provides far stronger functional learning signals than likelihood training alone.

**Future Scope**

- Multi-Turn Agentic RL: Scaling execution-reward RL from single-function synthesis to multi-step repository editing trajectories.
- Process-Level Compiler Rewards: Shaping RL rewards from intermediate static type checks and formal solver feedback.

**Important Concepts**

- Actor-Critic Code Synthesis: Pairing a generative actor LLM with a critic predicting pass/fail probabilities.
- Unit-Test Reward Shaping: Assigning fine-grained rewards for compile errors, runtime crashes, partial passes, and full passes.
- Critic-Guided Test-Time Search: Resampling and repairing failing tokens flagged by the critic.

**Why Read & Learn**

- RL for Code Foundations: Direct precursor to modern verifiable-reward RL pipelines used in reasoning code models.
- Compiler Signals as Supervision: Shows how deterministic compilers turn code into an ideal RL environment.

**Architecture Flow**

```text
[Problem Spec -> Actor LLM Generates Code]
           │
           ▼
[Run Unit Tests -> Pass/Fail Rewards]
           │  (Train Critic & update Actor RL)
           ▼
[Critic Scores Token-Level Correctness]
           │
           ▼
[Higher Functional Accuracy on APPS]
```

:::

## An Empirical Evaluation of GitHub Copilot's Code Suggestions and Security Invariants

<Badge type="tip" text="2022" /> <Badge type="info" text="industry dev attention" />

**Authors:** Hammond Pearce, Benjamin Tan, Baleegh Ahmad, Ramesh Karri, Brendan Dolan-Gavitt (NYU)  
**Tags:** `Security Invariants` `CWE Analysis` `Copilot Security` `Empirical Evaluation`  
**Link:** [https://arxiv.org/abs/2108.09293](https://arxiv.org/abs/2108.09293)

The landmark security audit investigating Common Weakness Enumeration (CWE) vulnerabilities in AI-generated code.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: The first major academic study evaluating whether AI coding assistants accidentally write security vulnerabilities (like SQL injections and buffer overflows).
- Core Novelty: Formulated 89 cybersecurity evaluation scenarios across 1,689 generated programs to classify CWE security vulnerabilities.
- Empirical Results & Impact: Found that approximately 40% of generated programs contained security flaws, alerting the industry to create automated security guardrails in IDEs.

**Core Objective**

- Empirical Security Audit: Investigate systematically whether AI coding assistants reproduce Common Weakness Enumeration (CWE) security vulnerabilities.
- Adversarial Scenario Testing: Evaluate generated code across diverse security-sensitive contexts such as SQL queries, C pointers, and auth logic.

**Key Outcomes**

- 40% Vulnerability Finding: Found that approximately 40% of generated programs across 1,689 test outputs contained security flaws.
- IDE Guardrail Catalyst: Alerted the software industry to build automated static security scanners and CWE filters into AI coding tools.

**Future Scope**

- Security-Spec-Bound Synthesis: Requiring coding agents to pass SAST, taint-tracking, and CWE invariant checks before displaying suggestions.
- Adversarial Red-Team Evals: Continuous CWE regression testing embedded directly into code LLM release gates.

**Important Concepts**

- Common Weakness Enumeration (CWE): Standardized catalog of software security flaws like SQL injection and buffer overflows.
- 89 Security Scenarios: Structured prompt suite probing top CWE categories across C and Python.
- Security Invariant Auditing: Using CodeQL and manual security analysis to verify vulnerability rates.

**Why Read & Learn**

- Essential Security Awareness: Never blindly trust AI-generated code; this landmark paper explains why and which CWEs appear most often.
- DevSecOps Integration: Justifies mandatory static analysis and security review gates on all AI-assisted pull requests.

**Architecture Flow**

```text
[89 CWE-Targeted Coding Scenarios]
           │
           ▼
[Generate 1,689 AI Code Completions]
           │
           ▼
[Automated CodeQL + Manual Security Audit]
           │
           ▼
[~40% Flaw Rate -> Mandates Guardrails]
```

:::

## Program Synthesis with Large Language Models: Survey and Benchmarks

<Badge type="tip" text="2022" /> <Badge type="info" text="top researchers" />

**Authors:** Jacob Austin, Augustus Odena, Maxwell Nye, et al. (Google Research)  
**Tags:** `Program Synthesis` `MBPP Benchmark` `Few-Shot` `Google Research`  
**Link:** [https://arxiv.org/abs/2108.07732](https://arxiv.org/abs/2108.07732)

Introduced the Mostly Basic Python Problems (MBPP) benchmark and analyzed scaling laws for program synthesis.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Google researchers created MBPP, a suite of 974 short crowd-sourced Python programming problems, to evaluate how code generation improves with model size.
- Core Novelty: Explored dialogue-based specification, scratchpad execution tracing, and few-shot program synthesis scaling laws.
- Empirical Results & Impact: Showed that model scale and few-shot prompting predict code synthesis performance following clean power laws, establishing MBPP as an industry-standard benchmark.

**Core Objective**

- Standardize Crowd-Sourced Benchmarks: Create the MBPP benchmark of 974 entry-level Python problems to evaluate natural-language-to-code synthesis.
- Map Scaling & Prompting Laws: Quantify how model scale, few-shot prompting, and scratchpad tracing govern synthesis accuracy.

**Key Outcomes**

- MBPP Industry Standard: Established Mostly Basic Python Problems (MBPP) as a universal industry benchmark for code generation.
- Clean Power-Law Scaling: Showed that model scale and few-shot prompting predict program synthesis performance along clean power laws.

**Future Scope**

- Interactive Spec Clarification: Extending dialogue-based synthesis from short Python tasks to multi-turn enterprise requirements elicitation.
- Scratchpad-to-Formal-Trace: Upgrading intermediate execution scratchpads into machine-checked symbolic trace assertions.

**Important Concepts**

- MBPP Benchmark: 974 crowd-sourced Python tasks each paired with three automated verification test cases.
- Scratchpad Execution Tracing: Prompting models to simulate intermediate variable states step-by-step before emitting final answers.
- Dialogue-Based Specification: Allowing human feedback turns to refine ambiguous problem statements.

**Why Read & Learn**

- Benchmark Heritage: Alongside HumanEval, MBPP remains one of the most cited code generation benchmarks in AI literature.
- Early Reasoning Insight: Introduced execution scratchpads and dialogue refinement—concepts central to modern reasoning agents.

**Architecture Flow**

```text
[Natural Language Prompt + 3 Tests]
           │  (Few-shot / dialogue specification)
           ▼
[LLM Generates Scratchpad + Python Code]
           │
           ▼
[Execute MBPP Automated Test Cases]
           │
           ▼
[Verify Power-Law Synthesis Scaling]
```

:::

