# Agents, RAG, Vector & Eval Tooling

Protocol SDKs, retrieval engines, vector databases, orchestration libraries, and evaluation harnesses.

<div class="tile-grid">

<article class="tile">
  <h3>PydanticAI</h3>
  <div class="pills">
    <span class="pill">Type Safety</span>
    <span class="pill">Structured Outputs</span>
    <span class="pill">Agent Framework</span>
    <span class="pill">Dependency Injection</span>
  </div>
  <p>Production Python agent framework bringing end-to-end static type safety, Pydantic schema validation, and clean dependency injection to LLM workflows. Brings the ergonomics of FastAPI and Pydantic data validation to AI agents so tool inputs, outputs, and dependencies are strictly typed and testable. Supports model-agnostic structured output retries, typed dependency injection, streaming validation, and OpenTelemetry observability.</p>
  <a class="tile-link" href="https://github.com/pydantic/pydantic-ai">Read source →</a>
</article>

<article class="tile">
  <h3>AlphaGenome</h3>
  <div class="pills">
    <span class="pill">Genomics</span>
    <span class="pill">DNA Sequence Model</span>
    <span class="pill">Variant Effect</span>
    <span class="pill">Single Base-Pair</span>
  </div>
  <p>Official toolkit and model interface for AlphaGenome, predicting thousands of multimodal genomic tracks and regulatory variant effects across 1-megabase DNA sequences. Lets biologists feed up to one million DNA base pairs into a unified model to predict how single-letter mutations alter gene expression, splicing, and 3D chromatin structure. Predicts RNA-seq, CAGE, chromatin accessibility, histone marks, splicing junctions, and 3D contact maps at single base-pair resolution.</p>
  <a class="tile-link" href="https://github.com/google-deepmind/alphagenome">Read source →</a>
</article>

<article class="tile">
  <h3>Docling</h3>
  <div class="pills">
    <span class="pill">Document Parsing</span>
    <span class="pill">PDF/Tables</span>
    <span class="pill">OCR</span>
    <span class="pill">RAG Ingestion</span>
  </div>
  <p>High-accuracy multimodal document parser converting complex PDFs, tables, formulas, and office docs into structured Markdown and JSON for LLMs. Fixes the biggest bottleneck in enterprise RAG—extracting multi-column layouts, tables, and equations cleanly from messy PDFs. Combines layout-analysis vision models (DocLayNet/TableFormer) with local execution and direct LangChain/LlamaIndex connectors.</p>
  <a class="tile-link" href="https://github.com/docling-project/docling">Read source →</a>
</article>

<article class="tile">
  <h3>Aider</h3>
  <div class="pills">
    <span class="pill">Coding Agent</span>
    <span class="pill">Terminal CLI</span>
    <span class="pill">Git-Native</span>
    <span class="pill">Repo Map</span>
  </div>
  <p>Terminal-native AI pair programming agent featuring tree-sitter repository maps, multi-file diffs, and automatic git commits. Works directly inside your local git repository to edit multiple files, run linters/tests, and commit clean diffs from the command line. Builds AST-based repo maps using tree-sitter, supports edit-format benchmarks, and connects to any cloud or local LLM.</p>
  <a class="tile-link" href="https://github.com/Aider-AI/aider">Read source →</a>
</article>

<article class="tile">
  <h3>LlamaIndex</h3>
  <div class="pills">
    <span class="pill">RAG</span>
    <span class="pill">Document Parsing</span>
    <span class="pill">Data Agents</span>
    <span class="pill">Vector Indexing</span>
  </div>
  <p>Data framework connecting private documents, SQL databases, and enterprise APIs to LLM retrieval and agentic workflows. Helps engineers ingest messy PDFs, tables, and knowledge bases, index them cleanly, and wire reliable retrieval into LLM agents. Offers hybrid vector/keyword retrievers, structured extraction workflows, event-driven agent orchestration, and evaluation primitives.</p>
  <a class="tile-link" href="https://github.com/run-llama/llama_index">Read source →</a>
</article>

<article class="tile">
  <h3>Qdrant</h3>
  <div class="pills">
    <span class="pill">Vector Search</span>
    <span class="pill">Rust</span>
    <span class="pill">Hybrid Retrieval</span>
    <span class="pill">Quantization</span>
  </div>
  <p>High-performance Rust vector database featuring HNSW indexing, payload-aware filtering, sparse/dense hybrid search, and binary quantization. Stores millions or billions of embeddings with rich JSON metadata filters for fast semantic and hybrid RAG retrieval. Supports scalar/product/binary vector quantization, multi-vector late interaction (ColBERT), and distributed shard replication.</p>
  <a class="tile-link" href="https://github.com/qdrant/qdrant">Read source →</a>
</article>

<article class="tile">
  <h3>pgvector</h3>
  <div class="pills">
    <span class="pill">PostgreSQL</span>
    <span class="pill">Vector Search</span>
    <span class="pill">HNSW</span>
    <span class="pill">ACID SQL</span>
  </div>
  <p>Open-source vector similarity search extension for PostgreSQL bringing HNSW/IVFFlat indexing directly into transactional SQL databases. Enables teams to store embeddings right alongside relational application tables with full ACID transactions and SQL joins. Supports exact and approximate HNSW/IVFFlat search, half-precision/binary vectors, and sparse vectors inside standard Postgres.</p>
  <a class="tile-link" href="https://github.com/pgvector/pgvector">Read source →</a>
</article>

<article class="tile">
  <h3>Milvus</h3>
  <div class="pills">
    <span class="pill">Distributed Vector DB</span>
    <span class="pill">RAG</span>
    <span class="pill">DiskANN</span>
    <span class="pill">Hybrid Search</span>
  </div>
  <p>Cloud-native distributed vector database scaling to tens of billions of embeddings with separated compute and object storage. Built for enterprise-scale vector workloads where teams need elastic cloud scaling, multi-tenancy, and DiskANN SSD indexing. Combines dense, sparse BM25, and binary vectors with GPU-accelerated CAGRA indexing and Kubernetes-native scaling.</p>
  <a class="tile-link" href="https://github.com/milvus-io/milvus">Read source →</a>
</article>

<article class="tile">
  <h3>MLflow</h3>
  <div class="pills">
    <span class="pill">MLOps</span>
    <span class="pill">Model Registry</span>
    <span class="pill">LLM Tracing</span>
    <span class="pill">Experiment Tracking</span>
  </div>
  <p>Linux Foundation open-source platform for ML experiment tracking, model registries, prompt/trace observability, and deployment governance. Gives teams one central place to log training metrics, version model artifacts, trace agent calls, and promote models safely to production. Includes experiment tracking, Unity/Model Registry, GenAI OpenTelemetry tracing, and standardized eval comparison UIs.</p>
  <a class="tile-link" href="https://github.com/mlflow/mlflow">Read source →</a>
</article>

<article class="tile">
  <h3>Weights &amp; Biases (wandb)</h3>
  <div class="pills">
    <span class="pill">Experiment Tracking</span>
    <span class="pill">Loss Curves</span>
    <span class="pill">Sweeps</span>
    <span class="pill">Weave</span>
  </div>
  <p>Developer-first SDK for logging live training curves, GPU telemetry, dataset artifacts, and hyperparameter sweeps in ML research. Turns noisy training scripts into live visual dashboards so researchers instantly spot loss spikes, gradient norms, and hardware bottlenecks. Tracks real-time system/GPU telemetry, artifacts, hyperparameter sweeps, and agent evaluation traces via companion tooling.</p>
  <a class="tile-link" href="https://github.com/wandb/wandb">Read source →</a>
</article>

<article class="tile">
  <h3>scikit-learn</h3>
  <div class="pills">
    <span class="pill">Classical ML</span>
    <span class="pill">Tabular Data</span>
    <span class="pill">Preprocessing</span>
    <span class="pill">Python</span>
  </div>
  <p>The enduring gold-standard Python library for tabular machine learning, statistical baselines, feature pipelines, and evaluation metrics. Before reaching for heavy neural networks, data scientists and engineers rely on scikit-learn for fast regression, classification, clustering, and preprocessing. Offers consistent estimator APIs, cross-validation utilities, gradient-boosted trees, and Array API compatibility across CPU and GPU backends.</p>
  <a class="tile-link" href="https://github.com/scikit-learn/scikit-learn">Read source →</a>
</article>

</div>
