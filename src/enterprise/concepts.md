# AI-Driven Engineering — Spotlight Concepts

<Badge type="info" text="2025–2026 High-Demand Skills & Engineering Frontiers" />

The highest-leverage architectural patterns, verification workflows, compiler abstractions, and agentic systems skills driving senior AI engineering growth.

## 1. Spec-Driven Development (SDD) & Delta Contracts

- Delta Spec Authoring (ADDED / MODIFIED / REMOVED): Structure change proposals as explicit machine-readable deltas against existing system blueprints rather than vague chat prompts.
- Living Blueprint Synchronization: Maintain a three-phase Propose -> Apply -> Archive lifecycle so merged changes continuously update the canonical system specification.
- Task-Bounded Agent Checklists: Decompose specs into discrete, verifiable subtasks with strict file boundaries so autonomous coding agents never wander into unrelated modules.
- In-Context Type Stubs for Private SDKs: Package minimal synthetic interface stubs and canonical call sequences inside specs so models adopt internal frameworks without hallucinating.
- Spec-to-Eval Traceability: Link every behavioral contract clause directly to automated acceptance tests and CI evaluation thresholds before implementation starts.

## 2. Agent Harness Design & Agent-Computer Interfaces

- Context Compaction & Sliding-Window Pruning: Design summarization and tool-output truncation layers that preserve architectural facts while staying inside optimal attention budgets.
- LM-Centric Editing Primitives (ACIs): Replace brittle line-number terminal tools with search-replace blocks, windowed file viewers, and immediate syntax-lint feedback.
- Meta-Harness Trace-Driven Optimization: Build outer-loop evaluators that analyze real failure logs and scores to systematically refactor retrieval and tool scaffolding.
- AST Repo-Maps & Dependency Slicing: Use Tree-sitter and static call graphs to feed compact symbol topology into agent prompts across multi-thousand-file monorepos.
- Deterministic Pre/Post Verification Hooks: Wire fast linters, type checkers, and security rules directly into tool-execution hooks so agents self-correct before finishing.

## 3. Stateful Agent Graphs & Multi-Agent Worktrees

- Cyclic State Machines & Durable Checkpointing: Model multi-step agents as explicit graphs with conditional retry loops, state persistence, and time-travel replay.
- Git Worktree Isolation & File Leases: Give concurrent coding workers isolated repository checkouts coordinated via pub/sub boards and time-bounded file ownership locks.
- Typed Asynchronous Actor Messaging: Replace blocking turn-based agent chats with non-blocking, schema-validated actor queues for high-throughput monorepo maintenance.
- SOP-Driven Role Separation: Enforce structured handoff artifacts (PRDs, interface schemas, test plans) between planner, implementer, auditor, and reviewer agents.
- Episodic Verbal Reflection Loops: Persist concise diagnostic summaries of failed test runs in working memory so agents adapt tactics across retry attempts.

## 4. Evaluation-Driven Development (EDD) & Execution Harnesses

- Statistical Regression Gates in CI/CD: Replace single binary assertions with multi-run pass@k distributions, latency budgets, and confidence bounds on every pull request.
- Calibrated LLM-as-a-Judge Protocols: Implement pairwise and rubric-based automated judges validated against human consensus to detect subtle quality drift.
- Containerized & Visual Issue Benchmarks: Build Dockerized fail-to-pass suites and headless screenshot-diffing harnesses to verify backend and frontend changes end to end.
- Verifier-Guided Test-Time Search (MCTS): Combine candidate tree search with execution-trace reward models to solve hard algorithmic and architectural bugs.
- Few-Shot Property & Edge-Case Test Synthesis: Condition code models on local function signatures and project idioms to generate high-coverage regression suites.

## 5. Neuro-Symbolic Verification & AI Code Security

- Closed-Loop Formal Consistency (Dafny / Lean 4): Cross-check generated code, docstrings, and formal specifications inside automated theorem-proving verification loops.
- Inductive Loop Invariant Synthesis: Prompt and fine-tune models to propose loop invariants and post-conditions checked deterministically by SMT solvers.
- CWE Vulnerability Auditing for AI Code: Embed static taint tracking and security invariant checks into IDE and CI pipelines to catch injection and bounds flaws early.
- Call-Graph Slicing for Automated PR Review: Isolate affected upstream and downstream symbols around every diff so review agents catch cross-file race conditions.
- Stack-Trace-Driven Automated Program Repair: Feed live production exceptions, recent commits, and local AST context into sandboxed canary patch generators.

## 6. Kernel Auto-Tuning, MLIR & Private Model Adaptation

- Triton Kernel Tiling & Meta-Heuristic Tuning: Automate GPU/NPU SRAM tiling, warp scheduling, and block-size search to rival hand-tuned accelerator libraries.
- MLIR Progressive Dialect Lowering: Master extensible compiler intermediate representations and affine loop passes targeting heterogeneous GPUs, NPUs, and RISC-V.
- Domain-Adapted Silicon & RTL Engineering: Pair domain-adapted pre-training with internal specification RAG to accelerate Verilog debugging and EDA scripting.
- 4-Bit QLoRA Adaptation for Internal Codebases: Fine-tune large open code models on private internal SDKs using 4-bit NormalFloat and paged optimizers on single GPUs.
- Commit-Diff & Fill-in-the-Middle Training Pipelines: Curate deduplicated, PII-scrubbed, git-diff training corpora that teach authentic refactoring and inline IDE completion.

