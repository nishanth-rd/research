# Reasoning, RL & Post-Training

Test-time compute scaling, chain-of-thought reasoning, reinforcement learning with verifiable rewards, and preference tuning.

<div class="tile-grid">

<article class="tile">
  <h3>DeepSeek-R1: Incentivizing Reasoning in LLMs via Large-Scale Reinforcement Learning</h3>
  <div class="pills">
    <span class="pill">Reasoning</span>
    <span class="pill">Cold-Start RL</span>
    <span class="pill">Test-Time Compute</span>
    <span class="pill">Chain-of-Thought</span>
  </div>
  <p>Introduces DeepSeek-R1-Zero (trained via pure RL without supervised warm-up) and DeepSeek-R1, which adds curated cold-start SFT data and multi-stage RL to achieve readable frontier reasoning. Shows via DeepSeek-R1-Zero that AI models can learn to think, backtrack, and self-correct complex math and code problems purely by being rewarded for correct answers, while DeepSeek-R1 adds cold-start data and multi-stage training for clean, readable reasoning. Introduces DeepSeek-R1-Zero, trained via large-scale RL with rule-based verifiers without SFT, alongside DeepSeek-R1, which combines curated cold-start fine-tuning with multi-stage RL and rejection sampling. 3% on MATH-500, sparking an open-source industry shift toward inference-time compute scaling.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2501.12948">Read source →</a>
</article>

<article class="tile">
  <h3>Kimi k1.5: Scaling Long-Context Multimodal Reasoning with Policy Optimization</h3>
  <div class="pills">
    <span class="pill">Multimodal</span>
    <span class="pill">Long-Context</span>
    <span class="pill">Visual Reasoning</span>
    <span class="pill">Policy RL</span>
  </div>
  <p>Scales multi-modal reinforcement learning to achieve frontier mathematical and visual reasoning over million-token contexts. Gives AI the ability to examine hundreds of dense PDF pages, high-resolution diagrams, and technical videos at once and reason through them step-by-step. Combines long-context visual encoding with policy optimization specifically tuned for visual chain-of-thought and spatial planning. Outperforms contemporary closed models on multi-discipline reasoning benchmarks while handling 2M+ token contexts natively.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2501.12599">Read source →</a>
</article>

<article class="tile">
  <h3>Qwen2.5-Max: Large-Scale Proprietary Mixture-of-Experts Foundation Model</h3>
  <div class="pills">
    <span class="pill">Qwen</span>
    <span class="pill">MoE Scaling</span>
    <span class="pill">Proprietary API</span>
    <span class="pill">RLHF</span>
  </div>
  <p>Proprietary large-scale Mixture-of-Experts model pretrained on over 20 trillion tokens and aligned with SFT and RLHF, served via Qwen Chat and the Alibaba Cloud Model Studio API. A flagship proprietary Mixture-of-Experts model accessed through cloud API and Qwen Chat rather than downloadable weights, competing directly with leading frontier cloud models on coding, math, and general reasoning. Large-scale MoE foundation model pretrained on over 20 trillion tokens, followed by Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF). 5 Sonnet across Arena-Hard, LiveBench, LiveCodeBench, and GPQA-Diamond.</p>
  <a class="tile-link" href="https://qwenlm.github.io/blog/qwen2.5-max/">Read source →</a>
</article>

<article class="tile">
  <h3>DAPO: An Open-Source LLM Reinforcement Learning System at Scale</h3>
  <div class="pills">
    <span class="pill">DAPO</span>
    <span class="pill">RLVR</span>
    <span class="pill">Post-Training RL</span>
    <span class="pill">Open Source</span>
  </div>
  <p>Open-source large-scale reinforcement learning recipe introducing Decoupled Clip and Dynamic Sampling Policy Optimization for reasoning models. Reproducing frontier RL reasoning gains requires careful stabilization tricks; DAPO open-sources the full algorithm, dataset, and verl implementation for scaling RL cleanly. Introduces Clip-Higher to avoid entropy collapse, Dynamic Sampling to filter trivial rollouts, token-level policy loss, and overlong reward shaping. 5-32B to 50% on AIME 2024 with half the training steps of prior GRPO baselines.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2503.14476">Read source →</a>
</article>

<article class="tile">
  <h3>DeepSeek-Coder-V2: Breaking the Barrier of Closed-Source Models in Code Intelligence</h3>
  <div class="pills">
    <span class="pill">Coding AI</span>
    <span class="pill">MoE</span>
    <span class="pill">338 Languages</span>
    <span class="pill">Repo-Level Reasoning</span>
  </div>
  <p>An open Mixture-of-Experts coding model supporting 338 programming languages and 128K context lengths. A specialized open-weights model designed specifically for software engineering that understands 338 programming languages and full multi-file codebases. Pre-trained from an MoE intermediate checkpoint with 6 trillion tokens focused on code, math, and repository refactoring with fill-in-the-middle training. 2% on HumanEval and outranked several leading proprietary models on SWE-bench real-world GitHub issue resolution.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2406.11931">Read source →</a>
</article>

<article class="tile">
  <h3>Command R+: Scalable Retrieval-Augmented Generation and Tool Use for Enterprise</h3>
  <div class="pills">
    <span class="pill">Command R+</span>
    <span class="pill">Enterprise RAG</span>
    <span class="pill">Tool Use</span>
    <span class="pill">Citation Grounding</span>
  </div>
  <p>Architected specifically for enterprise RAG workflows with automatic verifiable source citations and multi-step tool execution. Designed for corporate enterprises where accuracy is mandatory. Every claim the model generates is accompanied by exact clickable footnote citations to source documents. Native multi-step tool use and citation grounding integrated directly into pre-training, minimizing hallucinations across multilingual enterprise corpora.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2404.14324">Read source →</a>
</article>

<article class="tile">
  <h3>HybridFlow (verl): A Flexible and Efficient RLHF &amp; Post-Training Execution Framework</h3>
  <div class="pills">
    <span class="pill">HybridFlow</span>
    <span class="pill">verl</span>
    <span class="pill">RLHF Infra</span>
    <span class="pill">Distributed RL</span>
  </div>
  <p>Decouples RL control flow from actor/critic/rollout computation graphs, achieving up to 20x throughput gains across vLLM, FSDP, and Megatron. Training reasoning models with RL requires juggling generation engines and training engines simultaneously; HybridFlow coordinates both cleanly across GPU clusters. Uses a hierarchical single-controller + multi-controller programming model with 3D-HybridEngine parameter resharding between training and rollout. 6x throughput improvements over existing RLHF systems and powers the widely used open-source verl engine.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2409.19256">Read source →</a>
</article>

<article class="tile">
  <h3>Learning to Reason with LLMs: The Test-Time Compute Scaling Paradigm</h3>
  <div class="pills">
    <span class="pill">Test-Time Compute</span>
    <span class="pill">Reasoning</span>
    <span class="pill">Chain-of-Thought</span>
    <span class="pill">Search-and-Learning</span>
  </div>
  <p>Establishes a new scaling law showing that compute spent during inference ('thinking') reliably improves problem-solving accuracy. Proved that allowing models to spend more seconds 'thinking' and searching before answering produces PhD-level math and coding performance. Formalizes the test-time compute scaling law: performance scales smoothly with test-time thinking tokens just as it does with training compute. Qualified for the USA Math Olympiad (AIME) and ranked in the 89th percentile on Codeforces competitive programming contests.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2409.06857">Read source →</a>
</article>

<article class="tile">
  <h3>The Llama 3 Herd of Models: Open Foundation Architecture and 405B Scaling</h3>
  <div class="pills">
    <span class="pill">Llama 3.1</span>
    <span class="pill">405B Parameters</span>
    <span class="pill">Dense Scaling</span>
    <span class="pill">Synthetic Data</span>
  </div>
  <p>The first publicly available 405B parameter dense foundation model rivaling top-tier proprietary frontier systems. Meta trained and publicly released a massive 405-billion parameter AI model on 15 trillion tokens, matching the world's most powerful closed systems. Employs standard dense transformer scaling optimized for stability across 16,000 H100 GPUs with massive model-as-a-judge synthetic data filtering. Achieved parity with leading closed frontier models across STEM benchmarks, multilingual translation, and tool use without proprietary lock-in.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2407.21783">Read source →</a>
</article>

<article class="tile">
  <h3>Qwen2.5-Coder: The Code-Centric Foundation Model for Autonomous Engineering</h3>
  <div class="pills">
    <span class="pill">Qwen Coder</span>
    <span class="pill">32B Parameters</span>
    <span class="pill">Code Synthesis</span>
    <span class="pill">Open Weights</span>
  </div>
  <p>An open 32B coding model rivaling closed frontier code generators across code repair and unit test generation. 5 trillion tokens of code, mathematical logic, and documentation, excelling at writing, debugging, and explaining software. Combines synthetic execution feedback with real-world repository dependency trees across 128K context lengths. Became the top-ranked open-weights model for developer tools, powering modern coding agents and terminal assistants globally.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2409.12186">Read source →</a>
</article>

<article class="tile">
  <h3>Llama 3.3 70B: Frontier Intelligence in a Compact Commodity Server Footprint</h3>
  <div class="pills">
    <span class="pill">Llama 3.3</span>
    <span class="pill">70B Parameters</span>
    <span class="pill">Efficiency</span>
    <span class="pill">Distillation</span>
  </div>
  <p>Delivers 405B-class benchmark performance inside a 70B parameter model runnable on a single dual-GPU server. Distills the intelligence of a giant 405B model into a 70B model, letting companies run top-tier AI on standard enterprise hardware. Advanced knowledge transfer and post-training alignment combining iterative DPO and online preference distillation. Matched previous 405B benchmark scores across industry coding and math evaluations while cutting serving costs by over 75%.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2412.13671">Read source →</a>
</article>

<article class="tile">
  <h3>Phi-4: High-Yield Synthetic Data and Multi-Stage Reasoning in a 14B Footprint</h3>
  <div class="pills">
    <span class="pill">Phi-4</span>
    <span class="pill">14B Parameters</span>
    <span class="pill">Synthetic Data</span>
    <span class="pill">STEM Reasoning</span>
  </div>
  <p>Pioneers multi-agent synthetic data generation to achieve top-tier math and coding scores in a compact 14B model. Proves that carefully curated 'textbooks' created by AI can teach a small 14-billion parameter model to beat massive legacy frontier models. Multi-agent debate and self-revision pipelines generate synthetic STEM reasoning corpora, followed by DPO and KTO alignment. 4% on MATH) while running on a single local GPU.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2412.08905">Read source →</a>
</article>

<article class="tile">
  <h3>Math-Shepherd: Verify and Reinforce LLM Step-by-Step Reasoning Without Human Annotations</h3>
  <div class="pills">
    <span class="pill">PRM</span>
    <span class="pill">Process Supervision</span>
    <span class="pill">Step-by-Step Verification</span>
    <span class="pill">RL</span>
  </div>
  <p>Automates process-supervised reward modeling (PRM) to score reasoning steps without expensive human annotation. Instead of only grading whether the final math answer is right or wrong, Math-Shepherd automatically grades each intermediate step of a solution without human labor. Automatically generates step-level verifier labels by running Monte Carlo rollouts from intermediate reasoning steps to terminal correctness. Enabled modern reasoning models to train robust process verifiers at scale, dramatically reducing logical errors in multi-step proofs.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2312.08935">Read source →</a>
</article>

<article class="tile">
  <h3>Mistral Large 2: Advanced Reasoning, Multilingualism, and Frontier Code Generation</h3>
  <div class="pills">
    <span class="pill">Mistral Large 2</span>
    <span class="pill">123B Parameters</span>
    <span class="pill">Function Calling</span>
    <span class="pill">Multilingual</span>
  </div>
  <p>A 123B dense model optimized for multi-step reasoning, zero hallucination, and enterprise tool execution. A major European frontier model optimized for strict instruction following, complex mathematical reasoning, and error-free API tool calling. Features a 128K context window with enhanced system-prompt obedience and specialized training against sycophancy and hallucinations. 5% on HumanEval) while offering full model weight access.</p>
  <a class="tile-link" href="https://mistral.ai/news/mistral-large-2407/">Read source →</a>
</article>

<article class="tile">
  <h3>Command R: Retrieval-Augmented Generation at Production Scale</h3>
  <div class="pills">
    <span class="pill">RAG</span>
    <span class="pill">Tool Use</span>
    <span class="pill">Grounded Generation</span>
    <span class="pill">Enterprise</span>
  </div>
  <p>A 35B parameter model built specifically for low-latency retrieval-augmented generation and verifiable citation outputs. A specialized enterprise model designed to search databases and answer questions with exact citations, cutting down hallucination rates. Fine-tuned directly on search query synthesis, document ranking, and grounded generation with token-level source attribution. Provided enterprises with an affordable, accurate, and inspectable alternative to giant closed API models for internal search.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2403.04132">Read source →</a>
</article>

<article class="tile">
  <h3>Self-Rewarding Language Models: Training LLMs to Judge Themselves</h3>
  <div class="pills">
    <span class="pill">Self-Rewarding</span>
    <span class="pill">LLM-as-a-Judge</span>
    <span class="pill">Iterative DPO</span>
    <span class="pill">Superalignment</span>
  </div>
  <p>Trains the model to act as its own reward judge, creating a virtuous self-improvement cycle without human feedback. Investigates how an AI model can grade its own answers and use those self-assigned grades to train itself to get smarter over time without human teachers. Uses an LLM-as-a-Judge prompt within an iterative DPO loop, where the model generates training candidate responses and evaluates their quality simultaneously. Achieved successive improvements across instruction following and evaluation accuracy, laying the groundwork for autonomous superalignment.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.10020">Read source →</a>
</article>

<article class="tile">
  <h3>The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale</h3>
  <div class="pills">
    <span class="pill">Data Curation</span>
    <span class="pill">Synthetic Data</span>
    <span class="pill">Deduplication</span>
    <span class="pill">Pretraining</span>
  </div>
  <p>Releases 15-trillion-token curated web corpus and FineWeb-Edu educational filtering recipes via the open-source Datatrove pipeline. Model quality depends heavily on cleaning noisy internet text; FineWeb systematically ablates deduplication and educational quality filters at 15-trillion-token scale. Evaluates MinHash deduplication strategies and synthetic classifier-based educational scoring (FineWeb-Edu) using Datatrove at cluster scale. Models trained on FineWeb-Edu outperform prior open web corpora significantly on MMLU, ARC, and reasoning benchmarks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2406.17557">Read source →</a>
</article>

<article class="tile">
  <h3>Direct Preference Optimization: Your Language Model is Secretly a Reward Model</h3>
  <div class="pills">
    <span class="pill">DPO</span>
    <span class="pill">Alignment</span>
    <span class="pill">RLHF Alternative</span>
    <span class="pill">Preference Learning</span>
  </div>
  <p>Eliminated the need for complex reinforcement learning (PPO) by directly optimizing language models on preference pairs. Aligning AI models to follow instructions once required complex reinforcement learning. DPO aligns models with simple mathematical cross-entropy loss directly on good vs. bad examples.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2305.18290">Read source →</a>
</article>

<article class="tile">
  <h3>GLM-4-Voice: Towards Real-Time End-to-End Speech Reasoning and Generation</h3>
  <div class="pills">
    <span class="pill">Speech AI</span>
    <span class="pill">Voice-to-Voice</span>
    <span class="pill">Streaming Speech</span>
    <span class="pill">End-to-End</span>
  </div>
  <p>5 Hz) speech tokenizer. Replaces the clunky three-step voice assistant pipeline (speech-to-text, LLM, text-to-speech) with a single end-to-end spoken chatbot that directly understands and generates expressive speech. 5 Hz, 175 bps single-codebook speech tokenizer derived from an ASR encoder with a vector-quantized bottleneck, pretraining atop GLM-4-9B on 1 trillion tokens including synthesized speech-text interleaved data, paired with a streaming speech decoder. Supports real-time voice conversations with controllable vocal nuances (emotion, intonation, speech rate, and dialect) and begins streaming speech synthesis from as few as 10 audio tokens.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2412.02612">Read source →</a>
</article>

<article class="tile">
  <h3>Llama 3: Open Weights Foundation Architectures and Benchmark Leadership</h3>
  <div class="pills">
    <span class="pill">Llama 3</span>
    <span class="pill">Open Weights</span>
    <span class="pill">GQA</span>
    <span class="pill">15T Tokens</span>
  </div>
  <p>Pre-trained on 15 trillion tokens with an expanded 128K vocabulary, establishing new open-weights benchmarks. The initial release of Llama 3 in 8B and 70B sizes that redefined how capable open models can be on coding, reasoning, and instruction following. Uses a dense transformer with Grouped-Query Attention (GQA) and a large 128,256 token tiktoken vocabulary, pre-trained on high-yield filtered data. The 8B model matched or exceeded older 70B models, making frontier capabilities accessible to individual laptops and local developers.</p>
  <a class="tile-link" href="https://ai.meta.com/blog/meta-llama-3/">Read source →</a>
</article>

<article class="tile">
  <h3>Mixtral 8x22B: Open-Weights Sparse Mixture-of-Experts with 39B Active Parameters</h3>
  <div class="pills">
    <span class="pill">Mixtral 8x22B</span>
    <span class="pill">Sparse MoE</span>
    <span class="pill">Open Weights</span>
    <span class="pill">Native Function Calling</span>
  </div>
  <p>A 141-billion parameter open Sparse MoE model that activates 39B parameters per token with 64K context window. A massive open Mixture-of-Experts model that routes text between 8 specialized experts, offering near-frontier intelligence at high operational speeds. Employs top-2 routing across 8 experts of 22B parameters each, trained with native multi-lingual support and precise JSON structured output generation. Established top-tier open performance on mathematical reasoning, multilingual translation, and complex tool calling.</p>
  <a class="tile-link" href="https://mistral.ai/news/mixtral-8x22b/">Read source →</a>
</article>

<article class="tile">
  <h3>Toolformer: Language Models Can Teach Themselves to Use Tools</h3>
  <div class="pills">
    <span class="pill">Toolformer</span>
    <span class="pill">Tool Use</span>
    <span class="pill">API Calling</span>
    <span class="pill">Self-Supervised</span>
  </div>
  <p>Pioneered teaching models to self-invoke calculators, search engines, and calendars via self-supervised API tokens. Taught language models how and when to use external tools (like calculators or Wikipedia search) automatically whenever they encounter facts or calculations they don't know. Self-supervised generation of potential API call tokens inside raw text, retaining only those calls that provably reduced perplexity on subsequent tokens. 7B model to beat a 175B model on mathematical reasoning and factual question answering, founding the modern tool-calling agent paradigm.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2302.04761">Read source →</a>
</article>

<article class="tile">
  <h3>Tree of Thoughts: Deliberate Problem Solving with Large Language Models</h3>
  <div class="pills">
    <span class="pill">Tree of Thoughts</span>
    <span class="pill">Planning</span>
    <span class="pill">Search</span>
    <span class="pill">Problem Solving</span>
  </div>
  <p>Generalizes chain-of-thought into deliberate tree search with self-evaluation and backtracking (BFS/DFS). Instead of answering in a single linear sentence, Tree of Thoughts allows the model to explore multiple possible lines of reasoning, evaluate them, and backtrack if it hits a dead end. Formulates problem-solving as tree search (Breadth-First or Depth-First Search) where the LLM evaluates the promise of intermediate thought states. Boosted success on complex constraint tasks (like the Game of 24) from 4% under standard prompting to 74% with deliberate search.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2305.10601">Read source →</a>
</article>

<article class="tile">
  <h3>Orca: Progressive Learning from Complex Explanation Traces of GPT-4</h3>
  <div class="pills">
    <span class="pill">Orca</span>
    <span class="pill">Distillation</span>
    <span class="pill">Explanation Traces</span>
    <span class="pill">Student-Teacher</span>
  </div>
  <p>Proved that teaching models step-by-step reasoning traces from teacher models beats copying simple query-response pairs. Showed that smaller student AI models learn much better when they study the step-by-step thought processes of bigger models rather than just memorizing final answers. Progressive student-teacher alignment using rich explanation traces, system instructions, and step-by-step rationales harvested from teacher models. The 13B Orca model doubled the reasoning capabilities of standard open instruction-tuned models, setting a new paradigm for efficient synthetic distillation.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2306.02707">Read source →</a>
</article>

<article class="tile">
  <h3>Llama 2: Open Foundation and Fine-Tuned Chat Models</h3>
  <div class="pills">
    <span class="pill">Open Weights</span>
    <span class="pill">RLHF</span>
    <span class="pill">Grouped-Query Attention</span>
    <span class="pill">Safety Alignment</span>
  </div>
  <p>The watershed release of commercially permissible open-weight foundation models ranging from 7B to 70B parameters. The landmark open foundation model that enabled startups, universities, and enterprises globally to host, fine-tune, and control private state-of-the-art LLMs locally. Introduced Grouped-Query Attention (GQA) for 34B and 70B variants to cut memory bandwidth, combined with dual reward models for helpfulness and safety. Outperformed all contemporary open-source models on coding and reasoning benchmarks, sparking the modern open-source AI ecosystem.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2307.09288">Read source →</a>
</article>

<article class="tile">
  <h3>Mistral 7B: Outperforming LLaMA 2 13B on All Benchmarks</h3>
  <div class="pills">
    <span class="pill">Mistral 7B</span>
    <span class="pill">Sliding Window Attention</span>
    <span class="pill">GQA</span>
    <span class="pill">Open Weights</span>
  </div>
  <p>A 7B model utilizing Sliding Window Attention that outperformed LLaMA 2 13B across every standard evaluation. 0 that proved a small, carefully designed model can easily beat models twice its size. Integrates Grouped-Query Attention (GQA) with Sliding Window Attention (SWA), drastically reducing memory requirements for long context sequences. Outperformed LLaMA 2 13B across all coding, mathematics, and reasoning benchmarks, becoming the primary base model for hundreds of fine-tuned variants.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2310.06825">Read source →</a>
</article>

<article class="tile">
  <h3>Training Language Models to Follow Instructions with Human Feedback (InstructGPT)</h3>
  <div class="pills">
    <span class="pill">InstructGPT</span>
    <span class="pill">RLHF</span>
    <span class="pill">Human Alignment</span>
    <span class="pill">Instruction Following</span>
  </div>
  <p>The foundational paper that gave rise to ChatGPT by using Reinforcement Learning from Human Feedback (RLHF). Raw AI language models are trained merely to predict the next word on the internet; InstructGPT trained models to act as helpful, polite assistants that directly answer instructions. Pioneered the modern 3-step alignment recipe: 1. Demonstration Fine-Tuning -&gt; 2.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2203.02155">Read source →</a>
</article>

<article class="tile">
  <h3>Chain-of-Thought Prompting Elicits Reasoning in Large Language Models</h3>
  <div class="pills">
    <span class="pill">Chain-of-Thought</span>
    <span class="pill">Prompt Engineering</span>
    <span class="pill">Emergent Abilities</span>
    <span class="pill">Reasoning</span>
  </div>
  <p>Discovered that prompting models to 'think step by step' dramatically unlocks multi-step mathematical and symbolic reasoning. Found that if you simply ask an AI to write down its intermediate thinking steps before blurting out a final answer, its ability to solve math word problems and logic puzzles triples. Introduced Chain-of-Thought (CoT) prompting, showing that complex reasoning is an emergent ability that appears spontaneously as model scale crosses ~100B parameters. Boosted solve rates on GSM8K math benchmarks from 18% to over 57% on PaLM-540B without changing a single weight.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2201.11903">Read source →</a>
</article>

<article class="tile">
  <h3>Solving Quantitative Reasoning Problems with Language Models (Minerva)</h3>
  <div class="pills">
    <span class="pill">Minerva</span>
    <span class="pill">Math Reasoning</span>
    <span class="pill">STEM</span>
    <span class="pill">LaTeX Parsing</span>
  </div>
  <p>Proved that pre-training on scientific papers and LaTeX math unlocks high-level collegiate math problem solving. Language models previously failed at math because mathematical symbols were scrambled by standard tokenizers. Minerva showed that training directly on scientific papers lets AI solve university math exams. Pre-trained PaLM models on 118GB of scientific papers and arXiv papers preserving LaTeX mathematical notation, combined with majority-voting sampling.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2206.14858">Read source →</a>
</article>

<article class="tile">
  <h3>Scaling Instruction-Finetuned Language Models (Flan-T5)</h3>
  <div class="pills">
    <span class="pill">Flan-T5</span>
    <span class="pill">Instruction Tuning</span>
    <span class="pill">Zero-Shot</span>
    <span class="pill">Open Weights</span>
  </div>
  <p>Demonstrated that instruction tuning across 1,800+ diverse tasks dramatically improves zero-shot problem solving. Showed that teaching an AI model to follow hundreds of diverse real-world tasks (translating, summarizing, extracting tables) makes it dramatically better at answering new tasks it has never seen. Scaled instruction fine-tuning to 1,836 tasks, incorporating chain-of-thought demonstrations directly into the training mix across the encoder-decoder T5 architecture. Boosted benchmark performance across all model sizes by up to 10%, becoming the most widely deployed open-weights workhorse model of 2022–2023.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2210.11416">Read source →</a>
</article>

</div>
