# Edge & Hardware

`Verified: 2026-12-12`

## Topic Summary

Tracks AI accelerators, edge and on-device silicon, quantization, memory compression, interconnects, industry trends unlocking live on-device capabilities, and real-world hardware engineering and manufacturing bottlenecks.

## Macro Trends (Last 5 Years)

- **Sub-Byte, Ternary & Sub-1-Bit Quantization Wave:** Industry deployments have moved beyond INT8 and INT4 toward native 1.58-bit ternary, 2-bit QAT, and sub-1-bit binary factorization to shatter DRAM bandwidth bottlenecks.
- **Dedicated Micro-NPUs & Memory-Wall Silicon:** Semiconductor investments target on-die SRAM, unified memory buses, and low-wattage systolic NPUs to overcome off-chip DRAM energy penalties.
- **Memory Hierarchy Streaming & KV-Cache Engineering:** To support multi-turn assistants and 8K–32K contexts in tight RAM budgets, runtimes treat flash storage, unified RAM, and SRAM as a coordinated cache hierarchy.
- **Mobile-Native Compact Architectures & Parallel Decoding:** Architecture search and speculative verification are tailored specifically to mobile DRAM bandwidth, CPU vector units, and thermal budgets.
- **Universal Edge Compilers, Bare-Metal TinyML & Browser AI:** Software stacks are converging on zero-dependency C/C++ kernels, static SRAM arenas, and cross-platform shader compilation.
- **Hardware Execution & Reliability Bottlenecks:** Scaling silicon now hinges as much on thermals, power delivery, advanced packaging yields, HBM bandwidth, and software bring-up discipline as on raw compute density.

## General Summary

Over the last five years, hardware and edge AI shifted from chasing peak theoretical FLOPs toward delivered tokens per watt, on-device privacy, and full-stack co-design. Winning deployments pair aggressive compression and memory optimization with disciplined thermal, packaging, fab-yield, and software bring-up execution.

## Sub-Topics

- [Quantization & Compression](./02_quantization-and-compression.md)
- [KV Cache & Inference Efficiency](./03_kv-cache-and-inference-efficiency.md)
- [Accelerators, NPUs & On-Device Capabilities](./04_accelerators-npus-and-on-device.md)
- [Hardware Engineering Challenges & Bottlenecks](./05_hardware-challenges-and-failures.md)
