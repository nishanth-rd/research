# AI & Foundations

`Verified: 2026-12-12`

## Topic Summary

Covers core foundation model architectures, sparse mixture-of-experts, latent attention, state-space models, post-training reinforcement learning, and multimodal convergence.

## Macro Trends (Last 5 Years)

- **Inference-Time Compute & Reasoning Economics:** Budget allocation is shifting from one-pass next-token prediction toward deliberate test-time search, long chain-of-thought rollouts, and dynamic thinking budgets.
- **Sparse MoE, Latent Attention & Sub-Quadratic Architectures:** Dense quadratic transformers are giving way to sparse expert routing, compressed latent KV projections, and hybrid state-space blocks.
- **Post-Training RL, Verifiable Rewards & Synthetic Data:** Human preference labeling is yielding to rule-based reinforcement learning, automated process verifiers, and high-yield synthetic data curation.
- **Disaggregated Serving, KV-Cache Pools & Kernel Co-Design:** Production inference has evolved into distributed memory-centric systems with separate prefill/decode pools and hardware-specialized low-precision kernels.
- **Multimodal Convergence & High-Efficiency Distillation:** Native end-to-end speech, long-context visual reasoning, and spatio-temporal video transformers are converging alongside aggressive open distillation.

## General Summary

Over the last five years, foundational AI moved from scaling dense one-pass transformers to balancing pretraining efficiency with test-time reasoning, sparse activation, verifiable RL loops, and native multimodal modeling. The practical frontier now focuses as much on memory bandwidth, state compression, and data quality as on raw parameter count.

## Sub-Topics

- [State Space & Sub-Quadratic Models](./02_state-space-and-subquadratic.md)
- [Reasoning, RL & Post-Training](./03_reasoning-and-post-training.md)
- [Multimodal & Diffusion Systems](./04_multimodal-and-world-models.md)
- [MoE, Attention & Core Foundations](./05_moe-and-core-architectures.md)
