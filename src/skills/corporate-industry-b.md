# High-Demand Skills & Careers — corporate-industry (b)

<Badge type="tip" text="2 entries" />

## Modern Data Lakehouse, Streaming Feature Stores & Apache Iceberg

<Badge type="info" text="corporate-industry" /> <Badge type="tip" text="corporate core" /> <Badge type="tip" text="interdisciplinary bridge" />

**Tags:** `Lakehouse` `Apache Iceberg` `Kafka/Flink` `Feature Stores`

Building unified batch-and-streaming data architectures with open table formats (Iceberg/Delta), point-in-time feature correctness, and zero-leakage ML pipelines.

::: details What / Why / How, Q&A & Learning Roadmap
**What**

- Unified Analytical & ML Storage: Manages petabyte-scale structured and unstructured assets using open table formats (Apache Iceberg, Parquet/Arrow) with ACID time-travel snapshots.
- Real-Time Feature Engineering: Bridges Kafka/Flink streaming ingestion with online low-latency key-value stores and offline training parity.

**Why**

- No AI Without Clean Data Infrastructure: Enterprise surveys consistently show data quality, lineage, and latency parity consume the majority of applied ML engineering effort.
- Vendor-Lock-In Avoidance: Open table formats have become corporate standard across multi-cloud analytics and foundation-model curation.

**How**

- Point-in-Time Joins: Prevent future data leakage by reconstructing exact historical feature states at each label timestamp.
- Arrow Zero-Copy Pipelines: Stream columnar batches directly into DuckDB, Polars, or PyTorch DataLoaders without serialization overhead.

**Workflow**

```text
[Event Streams + Transactional DBs]
           │
           ▼
[Flink / Spark Streaming Transforms]
           │
           ├──► [Online Store (Low-Latency Serving)]
           │
           ▼
[Apache Iceberg Lakehouse (Time-Travel)]
           │
           ▼
[Point-in-Time Training Snapshots]
```

**Q&A**

- **Q: What is training-serving skew and how do feature stores prevent it?**  
  A: Training-serving skew occurs when offline training features differ subtly in logic or timing from online inference features; shared transformation definitions and point-in-time historical joins eliminate this drift.
- **Q: Why are open table formats like Apache Iceberg dominant?**  
  A: They decouple storage from compute engines, providing ACID transactions, schema evolution, and time-travel snapshots across Spark, Flink, Trino, and DuckDB.
- **Q: How does Apache Arrow accelerate ML data pipelines?**  
  A: Arrow provides a standardized language-independent columnar in-memory format enabling zero-copy interchange between SQL engines, Python, Rust, and GPU buffers.

**Learning Roadmap**

1. Stage 1: Master relational modeling, SQL window functions, and columnar formats (Parquet, Arrow).
2. Stage 2: Build batch + streaming transforms with DuckDB/Polars and Kafka or Flink.
3. Stage 3: Implement an Apache Iceberg lakehouse with schema evolution and point-in-time feature joins.

**Resources**

- [Apache Iceberg Official Docs](https://iceberg.apache.org/docs/latest/)
- [Apache Arrow Documentation](https://arrow.apache.org/docs/)
- [CMU Database Systems (15-445)](https://15445.courses.cs.cmu.edu/)

**Credible Sources**

- [U.S. Bureau of Labor Statistics — Database & Data Scientists](https://www.bls.gov/ooh/math/data-scientists.htm)
- [ACM SIGMOD / Systems Literature](https://dl.acm.org/)

:::

## AI Architecture Economics, Inference FinOps & Model Routing

<Badge type="info" text="corporate-industry" /> <Badge type="tip" text="corporate core" /> <Badge type="tip" text="high investment" />

**Tags:** `FinOps` `Model Routing` `Speculative Decoding` `Unit Economics`

Optimizing multi-model cascades, semantic/prefix caching, batching, and hardware-tier selection to cut inference TCO by 5–10x without sacrificing quality.

::: details What / Why / How, Q&A & Learning Roadmap
**What**

- Cost-Performance Systems Design: Combines cascading model routers (small local/distilled models first, frontier models only for hard queries), prompt-prefix caching, and quantization.
- Capacity & Hardware Sizing: Matches workload arithmetic intensity against GPU/NPU SKU pricing, spot/reserved capacity, and SLA latency targets.

**Why**

- Margin Preservation at Scale: Many enterprise and SaaS AI features fail commercially when naive frontier API calls cost more than customer subscription revenue.
- Executive Visibility: Boards and CFOs scrutinize AI inference unit economics closely across corporate software portfolios.

**How**

- Cascade Routing: Classify query complexity via a sub-10ms router model, answering 70–80% of requests via compact 3B–8B models and escalating only complex reasoning.
- Prefix & Semantic Caching: Structure system prompts stably to maximize KV-cache prefix reuse across turns.

**Workflow**

```text
[Incoming Request + Context]
           │
           ▼
[Prefix Cache / Semantic Cache Check]
           │ (cache miss)
           ▼
[Lightweight Difficulty Router (<10ms)]
           │
     ┌─────┴──────┐
     ▼            ▼
[Fast 8B Model] [Frontier Reasoning Model]
     │            │
     └─────┬──────┘
           ▼
[Confidence Check + Cost Telemetry]
```

**Q&A**

- **Q: Why does prompt ordering affect KV-cache hit rates?**  
  A: Prefix caching matches contiguous token sequences from the start of the prompt; placing static instructions and tool schemas first and dynamic user data last maximizes cache hits.
- **Q: When is self-hosting open-weight models cheaper than managed APIs?**  
  A: At high sustained utilization (>40–60% GPU duty cycle) with predictable traffic, especially when quantized batching and prefix caching amortize fixed cluster costs.
- **Q: How do you validate a model cascade without hurting UX?**  
  A: Measure task accuracy and p95 latency across stratified difficulty buckets and calibrate router escalation thresholds on held-out production logs.

**Learning Roadmap**

1. Stage 1: Understand transformer FLOPs, KV-cache memory math (2 * layers * heads * dim * bytes), and batching.
2. Stage 2: Benchmark quantized 7B/8B models vs. frontier models across real accuracy/latency/cost curves.
3. Stage 3: Implement a two-tier cascade router with prefix caching and per-request cost attribution.

**Resources**

- [vLLM Automatic Prefix Caching Docs](https://docs.vllm.ai/en/latest/)
- [FinOps Foundation Cloud Cost Framework](https://www.finops.org/framework/)
- [Stanford HAI AI Index Economics Chapter](https://hai.stanford.edu/ai-index)

**Credible Sources**

- [Stanford HAI — AI Index Report](https://hai.stanford.edu/ai-index)
- [Linux Foundation / FinOps Foundation](https://www.finops.org/framework/)

:::

