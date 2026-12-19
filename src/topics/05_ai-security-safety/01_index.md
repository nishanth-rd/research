# AI Security & Safety

`Verified: 2026-12-12`

## Topic Summary

Covers prompt-injection defenses, adversarial robustness, mechanistic interpretability, multi-agent oversight, and confidential compute for deploying capable AI safely.

## Macro Trends (Last 5 Years)

- **Agentic Prompt-Injection & Tool Sandboxing:** Autonomous tool-using agents expose external untrusted text directly into reasoning loops, forcing architectural defense-in-depth.
- **Representation Engineering & Circuit Breakers:** Safety defenses are moving inside internal residual-stream activations rather than stopping at surface refusal tokens.
- **Mechanistic Interpretability for Auditing:** Sparse Autoencoders and causal circuit tracing are transitioning from academic curiosity into scalable safety auditing tools.
- **Multi-Agent Oversight & Anti-Collusion:** As autonomous workflows move to multi-agent swarms, oversight mechanisms must defend against reward gaming and silent collusion.
- **Hardware Confidential AI & GPU TEEs:** Regulated sectors adopt silicon-rooted cryptographic isolation to protect weights, prompts, and KV caches in cloud clusters.

## General Summary

As models gain direct access to code, tools, and sensitive enterprise data, security shifted from static output filtering to system-level isolation, runtime oversight, and mechanistic auditing. Defense-in-depth—combining sandboxing, provenance tracking, and calibrated monitoring—is now mandatory for real deployments.

## Sub-Topics

- [Prompt Injection, Jailbreaks & Agent Oversight](./02_prompt-injection-and-agent-safety.md)
- [Interpretability, Alignment & Confidential Compute](./03_interpretability-and-confidential-compute.md)
