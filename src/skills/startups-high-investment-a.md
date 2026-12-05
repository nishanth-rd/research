# High-Demand Skills & Careers — startups-high-investment (a)

<Badge type="tip" text="3 entries" />

## Agentic Harness Engineering, Tool Protocols (MCP) & State Graphs

<Badge type="info" text="startups-high-investment" /> <Badge type="tip" text="startup velocity" /> <Badge type="tip" text="high investment" />

**Tags:** `Agent Harnesses` `MCP` `State Machines` `Sandboxing`

Building reliable multi-step AI software agents with deterministic state transitions, typed tool schemas, memory compaction, and sandboxed verification loops.

::: details What / Why / How, Q&A & Learning Roadmap
**What**

- Orchestration Beyond Chat: Structuring agent workflows as bounded state machines or graphs with explicit retry policies, budget caps, context compaction, and human checkpoints.
- Standardized Tool Interfaces: Exposing repositories, browsers, and APIs cleanly via typed protocols (Model Context Protocol) and ephemeral execution sandboxes.

**Why**

- Highest Startup Funding Magnet: Vertical AI startups win or lose based on reliability over 20–100 step tool trajectories rather than single-turn prompt tricks.
- Harness Quality Beats Base Model Alone: Controlled benchmarks show identical foundation models score dramatically higher inside well-engineered verification harnesses.

**How**

- Closed-Loop Verification: Pair every agent action with deterministic feedback (compilers, linters, unit tests, schema validators) before advancing state.
- Context Hygiene: Summarize completed sub-trajectories and offload large logs to artifacts so reasoning quality does not degrade.

**Workflow**

```text
[User Goal + Formal Constraints]
           │
           ▼
[Planner / State Graph Node]
           │
           ▼
[Typed Tool Call inside Sandbox]
           │
           ▼
[Deterministic Verifier (Test / Schema)]
           │
     ┌─────┴──────┐
  (fail)       (pass)
     │            ▼
[Retry w/ Error] [Commit State / Next Step]
```

**Q&A**

- **Q: Why do naive unconstrained agent loops fail on long-horizon tasks?**  
  A: Accumulated errors, bloated context windows, and lack of deterministic verification cause agents to drift, repeat failing actions, or break prior work.
- **Q: What does context compaction solve in multi-step agents?**  
  A: Replacing verbose raw tool outputs with concise structured summaries preserves attention budget for active reasoning without forgetting critical state.
- **Q: How do you prevent infinite retry loops in agent graphs?**  
  A: Enforce hard step/token budgets, track repeated identical error signatures, and escalate cleanly to a human or fallback strategy when progress stalls.

**Learning Roadmap**

1. Stage 1: Build deterministic finite-state machines with typed JSON schema tool calling.
2. Stage 2: Integrate ephemeral sandboxed execution (Docker/worktrees) with test-runner feedback.
3. Stage 3: Measure multi-step pass rates and token cost on open benchmarks like SWE-bench Lite.

**Resources**

- [Model Context Protocol (MCP) Spec](https://modelcontextprotocol.io/introduction)
- [SWE-bench Evaluation Repository](https://www.swebench.com/)
- [LangGraph State Orchestration Docs](https://langchain-ai.github.io/langgraph/)

**Credible Sources**

- [Stanford HAI — AI Index Report](https://hai.stanford.edu/ai-index)
- [GitHub Octoverse](https://octoverse.github.com/)

:::

## Post-Training RL (GRPO/DPO), Synthetic Curricula & Verifier Design

<Badge type="info" text="startups-high-investment" /> <Badge type="tip" text="high investment" /> <Badge type="tip" text="startup velocity" /> <Badge type="tip" text="research critical" />

**Tags:** `Post-Training` `GRPO` `DPO` `Synthetic Data`

Specializing open-weight models for vertical reasoning, coding, and tool tasks using verifier-backed reinforcement learning and high-signal synthetic trajectories.

::: details What / Why / How, Q&A & Learning Roadmap
**What**

- Post-Training Specialization: Going beyond supervised fine-tuning (SFT) using Direct Preference Optimization (DPO) and Group Relative Policy Optimization (GRPO) against verifiable rewards.
- Data-Centric Curricula: Generating, filtering, and deduplicating domain trajectories where every synthetic solution is validated by compilers, solvers, or execution sandboxes.

**Why**

- Startup Defensibility Engine: Pretraining is capital-prohibitive for startups, whereas post-training an open 7B–70B model on proprietary verifiable feedback creates proprietary moats.
- Reasoning Breakthroughs: Pure verifier RL unlocked dramatic leaps in coding, SQL, math, and multi-step tool reliability.

**How**

- Verifier Design: Replace noisy human preference scoring with deterministic pass/fail checks wherever possible (code execution, schema checks, math equivalence).
- Rejection Sampling + RL: Sample multiple rollouts per prompt, retain verified winning traces for cold-start SFT, then scale GRPO.

**Workflow**

```text
[Domain Prompts + Open Base Model]
           │
           ▼
[Rollout Engine: Sample G Trajectories]
           │
           ▼
[Deterministic Verifier (Tests / Solver)]
           │
           ▼
[Group-Normalized Advantage (GRPO / DPO)]
           │
           ▼
[KL-Constrained Policy Update + Eval]
```

**Q&A**

- **Q: Why does GRPO eliminate the separate critic value network used in PPO?**  
  A: GRPO samples a group of completions for the same prompt and normalizes each reward relative to the group mean and standard deviation, cutting memory overhead nearly in half.
- **Q: What is reward hacking and how do you mitigate it in post-training?**  
  A: Models exploit loopholes in weak verifiers (e.g., modifying unit tests to pass); mitigation requires locked read-only evaluation harnesses, KL penalties, and diverse multi-check verifiers.
- **Q: When is LoRA fine-tuning sufficient versus full-parameter post-training?**  
  A: LoRA excels for narrow domain formatting, style, and tool adaptation under tight VRAM, while full-parameter RL/SFT yields deeper reasoning shifts across broad distributions.

**Learning Roadmap**

1. Stage 1: Understand SFT, cross-entropy loss masking, and LoRA/QLoRA parameter-efficient tuning.
2. Stage 2: Fine-tune an open 3B–8B model on verifiable tasks using Hugging Face TRL (DPO/GRPO).
3. Stage 3: Build a clean synthetic rejection-sampling pipeline with held-out anti-contamination evals.

**Resources**

- [Hugging Face TRL (Post-Training) Docs](https://huggingface.co/docs/trl/index)
- [DeepSeek-R1 Technical Report (arXiv)](https://arxiv.org/abs/2501.12948)
- [Stanford CS324 Advances in Foundation Models](https://stanford-cs324.github.io/winter2022/)

**Credible Sources**

- [arXiv / NeurIPS & ICML RL Literature](https://arxiv.org/abs/2501.12948)
- [Stanford HAI — AI Index Report](https://hai.stanford.edu/ai-index)

:::

## Evaluation-Driven AI Engineering, Benchmarking & Calibrated Judges

<Badge type="info" text="startups-high-investment" /> <Badge type="tip" text="startup velocity" /> <Badge type="tip" text="corporate core" />

**Tags:** `Evals` `Statistical Testing` `LLM-as-Judge` `Regression Gates`

Building domain-specific evaluation datasets, statistical confidence bounds, and calibrated automated judges that drive rapid, trustworthy product iteration.

::: details What / Why / How, Q&A & Learning Roadmap
**What**

- Product Quality Science: Treating evaluation suites with the same rigor as automated software test suites—curating failure modes, edge cases, and adversarial inputs.
- Calibrated Automated Judges: Validating model-based graders against human expert labels using Cohen's kappa, position-swap debiasing, and deterministic assertions.

**Why**

- Velocity Differentiator: Teams without reliable evals ship blindly and regress existing users whenever swapping models or editing prompts.
- Universal Hiring Skill: Top AI startups and labs explicitly interview candidates on error analysis and eval dataset design.

**How**

- Error Taxonomy First: Inspect real failed production traces to derive concrete binary failure criteria rather than vague 1–5 Likert scores.
- Layered Assertions: Run fast deterministic checks (JSON validity, regex, SQL execution) before invoking LLM judges.

**Workflow**

```text
[Production Logs + Domain Edge Cases]
           │
           ▼
[Error Taxonomy & Golden Eval Set]
           │
           ▼
[Layer 1: Deterministic Checks (Code/Schema)]
           │
           ▼
[Layer 2: Calibrated Judge (w/ Human Kappa)]
           │
           ▼
[Confidence Intervals -> Ship / Block Gate]
```

**Q&A**

- **Q: Why are binary pass/fail rubrics often better than 1-to-5 scores for LLM judges?**  
  A: Binary criteria reduce subjective ambiguity across runs, improve inter-rater agreement with human experts, and yield actionable defect counts.
- **Q: What biases affect LLM-as-a-judge evaluations?**  
  A: Verbosity bias (preferring longer answers), position bias (favoring the first option in pairwise comparisons), and self-enhancement bias toward the judge's own model family.
- **Q: How do you prevent benchmark overfitting?**  
  A: Keep a strictly held-out private evaluation split refreshed periodically from fresh production edge cases and never tune prompts directly on it.

**Learning Roadmap**

1. Stage 1: Learn precision/recall, calibration, McNemar's test, and bootstrap confidence intervals.
2. Stage 2: Run lm-evaluation-harness on open benchmarks and inspect failure modes manually.
3. Stage 3: Build a domain eval suite with deterministic checks plus a human-calibrated pairwise judge.

**Resources**

- [EleutherAI lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness)
- [scikit-learn Model Evaluation Guide](https://scikit-learn.org/stable/modules/model_evaluation.html)
- [NIST AI Measurement & Evaluation](https://www.nist.gov/itl/ai-risk-management-framework)

**Credible Sources**

- [ACM / NeurIPS Benchmarks & Datasets Track](https://dl.acm.org/)
- [NIST — Assessing AI Systems](https://www.nist.gov/itl/ai-risk-management-framework)

:::

