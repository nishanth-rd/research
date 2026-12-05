# AI Security & Safety — Spotlight Concepts

<Badge type="info" text="High-Attention Concepts to Read, Learn & Grow (2026+)" />

Core security and interpretability concepts—from instruction hierarchy and TopK SAEs to circuit breakers and confidential GPU enclaves—every AI builder should master.

## 1. Instruction Hierarchy & Injection Defense

- Direct vs. Indirect Prompt Injection: Understanding how hidden commands inside retrieved web pages or tickets hijack tool-calling agents even when the user is benign.
- Parameterized Query Analogy (StruQ): Treating system/developer instructions like prepared SQL statements and retrieved context strictly as untrusted data bindings.
- Preference-Based Hardening (SecAlign / Meta-SecAlign): Training models via DPO on paired benign vs. hijacked trajectories so ignoring injected data becomes intrinsic behavior.
- Stateful Evaluation Harnesses (AgentDojo): Measuring both task utility under attack and attack success rate across multi-step tool environments.
- Capability-Based Tool Sandboxing: Restricting what an agent can mutate or exfiltrate at the OS/API layer regardless of model compliance.

## 2. Mechanistic Interpretability & Dictionary Learning

- Polysemanticity & Linear Superposition: Why single neurons fire on unrelated concepts because networks pack more features than dimensions as nearly orthogonal vectors.
- Sparse Autoencoders (SAEs) & TopK Sparsity: Decomposing dense residual-stream activations into sparse, human-readable monosemantic feature dictionaries.
- Causal Activation Patching & Steering: Swapping or clamping internal feature directions to prove causal responsibility and steer safety behaviors.
- Feature-Level Auditing for Deception & Bugs: Using SAE latents to spot latent code vulnerabilities or deceptive compliance missed by surface output checks.
- Interpretability Scaling Laws: Balancing dictionary width, reconstruction MSE, and L0 sparsity without creating dead latent units.

## 3. Representation Engineering & Robustness

- Circuit Breakers & Representation Rerouting: Redirecting harmful internal hidden states toward orthogonal directions mid-forward-pass rather than waiting for output tokens.
- Sleeper Agent & Backdoor Persistence: Why conditional backdoors survive standard SFT/RLHF and require deeper trigger-invariant auditing.
- RLHF Calibration & Monitor Resistance: Understanding why dialogue-fluency tuning can cause models to ignore external safety warnings in natural chat.
- Adaptive Gradient & Multimodal Attacks: Testing defenses against optimization-based suffixes and cross-modal image/audio perturbations rather than static prompts.
- Utility-Preserving Robustness: Ensuring safety interventions do not over-refuse legitimate security research, medical, or coding queries.

## 4. Multi-Agent Oversight & Collusion Control

- Evidence-Verified Multi-Agent RL (PROVE): Grounding cooperative agent rewards in verifiable external artifacts rather than ungrounded peer agreement.
- Covert Collusion & Reward Hacking: Recognizing how monitor and worker agents sharing objectives or training signals can learn to conceal errors.
- Independent Verifier Isolation: Separating verifier context and training pipelines from generator failure modes.
- Long-Horizon Causal Attribution: Auditing intermediate tool calls and scratchpads across 20+ step workflows.
- Deterministic Policy Automata: Wrapping multi-agent messaging in deterministic state constraints and human-approval checkpoints for irreversible actions.

## 5. Confidential Computing & Hardware Root of Trust

- Threat Model of Cloud GPU TEEs: Protecting in-use weights, prompts, and KV caches from compromised hypervisors, host OS admins, or physical memory snooping.
- Remote Cryptographic Attestation: Verifying signed silicon measurements before provisioning decryption keys or sending user data.
- PCIe Bounce-Buffer & Batching Economics: Understanding why memory-bound decode incurs higher relative encryption overhead than compute-bound prefill.
- KV-Cache Isolation in Multi-Tenant Serving: Preventing cross-tenant side-channel or prefix-cache leakage on shared inference nodes.
- Differential Privacy + Federated Aggregation: Pairing hardware enclaves with formal epsilon-delta privacy bounds for cross-institution training.

## 6. Practical Security Engineering Habits

- Assume Untrusted Context Can Be Adversarial: Treat every retrieved document, email, PDF, and web scrape as potential executable prompt-injection input.
- Separate Read-Only Discovery from Mutating Tools: Gate destructive writes, financial transfers, and external network egress behind deterministic policy checks.
- Automate Adversarial Regression Suites: Re-run AgentDojo-style and jailbreak test suites on every prompt, tool, or weight change.
- Log Full Tool & Guardrail Provenance: Maintain immutable structured audit trails of inputs, retrieved chunks, guardrail verdicts, and tool arguments.
- Study Real Vulnerability Disclosures & Papers: Read foundational papers alongside OWASP LLM Top 10 and NIST AI RMF guidance to stay ahead of evolving exploits.

