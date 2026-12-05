# High-Demand Skills & Careers — tech-ai-infra (b)

<Badge type="tip" text="1 entries" />

## Cloud-Native GPU Scheduling, Kubernetes & Multi-Tenant Compute Infra

<Badge type="info" text="tech-ai-infra" /> <Badge type="tip" text="corporate core" /> <Badge type="tip" text="high investment" />

**Tags:** `Kubernetes` `Kueue` `MIG/RDMA` `Cluster Autoscaling`

Orchestrating multi-tenant GPU clusters with topology-aware gang scheduling, fractional GPU sharing, health checks, and elastic spot recovery.

::: details What / Why / How, Q&A & Learning Roadmap
**What**

- AI Cluster Orchestration: Managing thousands of heterogeneous accelerators using Kubernetes, Kueue, Ray, Slurm bridges, and Dynamic Resource Allocation (DRA).
- Topology-Aware Placement: Scheduling distributed jobs onto single NVLink domains or adjacent InfiniBand leaf switches to prevent cross-rack bottlenecks.

**Why**

- Idle GPUs Burn Capital: Enterprise and neocloud operators invest heavily in infra engineers who raise fleet utilization from ~30% to >70% safely.
- Multi-Team Fairness: Research and product teams share expensive GPU pools needing quotas, preemption, and instant fault eviction.

**How**

- Gang Scheduling: Ensure all N workers of a distributed training job start atomically rather than deadlocking partially allocated nodes.
- Automated Node Health Probing: Run GPU DCGM/NCCL diagnostics before admitting nodes to production pools.

**Workflow**

```text
[Training / Serving Job Manifest]
           │
           ▼
[Queue & Quota Controller (Kueue)]
           │
           ▼
[Topology-Aware Gang Scheduler]
           │ (NVLink / RDMA locality)
           ▼
[DCGM Health Check -> Pod Dispatch]
           │
           ▼
[Elastic Autoscaler + Fault Eviction]
```

**Q&A**

- **Q: Why is standard Kubernetes Pod scheduling bad for distributed ML training?**  
  A: Default schedulers place pods one-by-one without gang semantics or NVLink/InfiniBand rack-topology awareness, causing deadlocks or severe inter-node communication slowdowns.
- **Q: When is NVIDIA MIG preferred over time-slicing for GPUs?**  
  A: MIG provides hardware-level memory and fault isolation between tenants—essential for multi-tenant production serving—whereas time-slicing shares memory without hard QoS.
- **Q: How do you prevent bad GPUs from silently failing jobs?**  
  A: Deploy node-problem-detector and pre-flight DCGM/NCCL health checks that cordon degraded GPUs automatically.

**Learning Roadmap**

1. Stage 1: Learn Linux cgroups/namespaces, containers, and core Kubernetes scheduling primitives.
2. Stage 2: Practice batch job queuing with Kueue or Ray on a multi-worker local/cloud cluster.
3. Stage 3: Implement topology-aware placement, Prometheus DCGM metrics, and automated fault recovery.

**Resources**

- [CNCF Kubernetes Scheduling Docs](https://kubernetes.io/docs/concepts/scheduling-eviction/)
- [Kubernetes Kueue Batch System](https://kueue.sigs.k8s.io/docs/)
- [Ray Cluster Orchestration Docs](https://docs.ray.io/en/latest/)

**Credible Sources**

- [Cloud Native Computing Foundation (CNCF)](https://www.cncf.io/)
- [Linux Foundation Training & Research](https://www.linuxfoundation.org/research)

:::

