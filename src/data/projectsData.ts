export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectMoreDetail {
  label: 'Architecture' | 'Key decision' | 'Testing & results' | 'Limitations';
  text: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: 'Security & Systems' | 'AI & ML' | 'Game Dev' | 'Web & Mobile';
  status: 'COMPLETE' | 'WIP';
  language: string;
  repo: string;
  desc: string;
  tech: string;
  highlights: string[];
  moreDetails?: ProjectMoreDetail[];
  metrics?: ProjectMetric[];
  screenshot?: string;
  screenshotAlt?: string;
  year?: string;
  publication?: string;
  featured?: boolean;
  note?: string;
  detailUrl?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'associative-memory-qa',
    name: 'Associative-Memory-QA',
    category: 'AI & ML',
    status: 'WIP',
    language: 'Python',
    repo: 'https://github.com/AllRock666/Associative-Memory-QA',
    detailUrl: '/projects/associative-memory-qa/',
    featured: true,
    screenshot: '/screenshots/associative-memory-qa.webp',
    screenshotAlt: 'Associative-Memory-QA Scientific Benchmarks dashboard displaying HotpotQA All@10 metrics and artifact provenance',
    desc: 'Research study and RAG application testing whether modern Hopfield networks improve multi-hop and bitemporal legal retrieval.',
    tech: 'Python, PyTorch, Sentence-Transformers, FAISS, FastAPI, Streamlit, rank-bm25, MLflow',
    metrics: [
      { value: '85.0% vs 79.7%', label: 'HotpotQA All@10 (R1 vs G2→E)' },
      { value: '37.0% vs 30.3%', label: 'MuSiQue All@10 (R1 vs G2→E)' },
      { value: '+63.3% Top-1', label: 'Date filtering vs unfiltered RAG (legal)' }
    ],
    highlights: [
      'Two-hop retrieval pipeline fusing BM25 and all-MiniLM-L6-v2 cosine via RRF with cross-encoder reranking.',
      'Bitemporal legal graph retriever filtering clauses by valid-time intervals and transaction-time logs.',
      'Negative result: Hopfield soft readout and confidence gating yielded no gain over hard argmax.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: 'FastAPI + Streamlit RAG pipeline combining HybridRRF (k0 = 60), cross-encoder reranking, FAISS HNSW, and BiTemporalGraph filtering.'
      },
      {
        label: 'Key decision',
        text: 'Locked protocols to Holm/Bonferroni error control and 20,000 paired bootstrap CIs, with zero hardcoded benchmark literals in UI code.'
      },
      {
        label: 'Testing & results',
        text: '300-query splits beat baselines on HotpotQA (85.0% vs 79.7%), MuSiQue (37.0% vs 30.3%), and 2Wiki (64.0% vs 60.7%); +63.3% legal Top-1.'
      },
      {
        label: 'Limitations',
        text: '1-step Hopfield equals cosine (300/300 match), BiTemporalGraph gives +0.00% over a flat table, and soft readout adds no gain (Holm p = 1.0).'
      }
    ],
    year: '2024'
  },
  {
    id: 'veripoc',
    name: 'VeriPoC',
    category: 'Security & Systems',
    status: 'WIP',
    language: 'Python',
    repo: 'https://github.com/AllRock666/veripoc',
    detailUrl: '/projects/veripoc/',
    featured: true,
    screenshot: '/screenshots/veripoc.webp',
    screenshotAlt: 'VeriPoC triage report view showing 100% precision, 100% recall, 85.7% strict FPRR, and CWE-89 SQLi verification proof',
    desc: 'Checks security scanner alerts by running proofs of concept in a Docker sandbox and judging them with deterministic oracles.',
    tech: 'Python, Docker, SQLite, Playwright, OWASP ZAP, Nuclei, Semgrep',
    metrics: [
      { value: '100% / 100%', label: 'Precision & recall (20-finding × 3)' },
      { value: '88.1% ± 3.4%', label: 'Strict false-positive reduction' },
      { value: '3.39s avg', label: 'Mean latency (qwen2.5-coder:7b)' }
    ],
    highlights: [
      'Ingests OWASP ZAP, Nuclei, and Semgrep SARIF alerts, deduplicating by canonical path, parameter, and CWE.',
      'Synthesizes benign Python/Playwright verification scripts via local qwen2.5-coder:7b with up to 3 retry cycles.',
      'Executes PoCs in isolated Docker containers and assigns verdicts strictly via deterministic code oracles.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: '5-stage Typer CLI + SQLite pipeline running read-only Docker sandboxes (cap_drop ALL, no egress) against Juice Shop and DVWA.'
      },
      {
        label: 'Key decision',
        text: 'Excluded the LLM from verdicts; deterministic oracles check SQLi canaries/timing, DOM dialogs, SSRF callbacks, and cross-user IDOR.'
      },
      {
        label: 'Testing & results',
        text: '3 repeated runs on 20 lab findings hit 100% precision & recall vs 30.0% raw scanner and 36.0% zero-shot LLM; 70% solved on try 1.'
      },
      {
        label: 'Limitations',
        text: 'Tested on a 20-finding local lab; deterministic oracles cover 4 classes (SQLi, XSS, SSRF, IDOR) and 2/20 SSRF alerts stayed inconclusive.'
      }
    ]
  },
  {
    id: 'floorviz',
    name: 'FloorViz',
    category: 'Web & Mobile',
    status: 'COMPLETE',
    language: 'Python / JavaScript',
    repo: 'https://github.com/AllRock666/FloorViz',
    featured: true,
    screenshot: '/screenshots/floorviz.webp',
    screenshotAlt: 'FloorViz Three.js 3D architectural model generated from floor_plan.dxf with 26 walls, 5 rooms, 4 doors, and 1 window',
    desc: 'Turns 2D floor plans (DXF, images, PDF) into interactive 3D models with browser and VR walkthroughs.',
    tech: 'Python, FastAPI, OpenCV, ezdxf, Shapely, Three.js, WebXR, Docker',
    metrics: [
      { value: '26 walls / 5 rooms', label: 'Sample DXF parsed in 233.5 ms' },
      { value: '8 input formats', label: 'DXF, PDF & 6 raster image types' }
    ],
    highlights: [
      'Ingests vector DXF layers and raster/PDF plans via ezdxf, Shapely, OpenCV, and Poppler.',
      'Pairs parallel double-line segments into walls, segments rooms, and infers door/window openings.',
      'Renders interactive 3D Three.js walkthroughs with blueprint/realistic materials, minimap, and WebXR.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: 'FastAPI pipeline (/upload, /process, /model, /debug-image) paired with a zero-build Three.js viewer and WebXR room tour.'
      },
      {
        label: 'Key decision',
        text: 'Used headless OpenCV and a single-file Three.js frontend to avoid bundler overhead and X11 display dependencies in containers.'
      },
      {
        label: 'Testing & results',
        text: 'Includes pytest unit and integration tests (test_pipeline.py) for layer rules, wall pairing, and 3D boxes; sample DXF ran in 233.5 ms.'
      },
      {
        label: 'Limitations',
        text: 'Processes jobs synchronously in memory without persistent storage or raster/PDF ground-truth accuracy benchmarks.'
      }
    ]
  },
  {
    id: 'caneccs-mlops',
    name: 'CaneCCS-MLOps',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'Python',
    repo: 'https://github.com/AllRock666/CaneCCS-MLOps-Sugarcane-CCS-Prediction-with-a-CI-CD-Pipeline-and-ML-Monitoring',
    screenshot: '/screenshots/caneccs-mlops.webp',
    screenshotAlt: 'CaneCCS-MLOps Grafana monitoring dashboard displaying predictions per minute, p95 latency, median CCS, Brix drift z-score, and low-CCS batches',
    desc: 'End-to-end MLOps pipeline that predicts Commercial Cane Sugar % for sugarcane batches, trained on synthetic weighbridge-lab data.',
    tech: 'scikit-learn, Flask, MLflow, Evidently, Jenkins, Docker, Prometheus, Grafana',
    metrics: [
      { value: 'MAE 0.118 / R² 0.986', label: '4,800 synthetic train batches' },
      { value: '7-stage Jenkins', label: 'Checkout to smoke-test CI/CD' },
      { value: '6-panel Grafana', label: '5s Prometheus scrape + alerts' }
    ],
    highlights: [
      'Serves GradientBoostingRegressor CCS % predictions via Flask with brix/pol validation and A/B/C grading.',
      'Tracks experiments in MLflow and runs Evidently Wasserstein and KS data-drift checks.',
      'Streams live Brix drift z-scores, p95 latency, and low-CCS (<9) alerts to Prometheus and Grafana.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: 'Flask inference API, MLflow tracking, Evidently drift checks, Prometheus 5s scraping, 6-panel Grafana, and 7-stage Jenkins CI/CD.'
      },
      {
        label: 'Key decision',
        text: 'Added a rolling 50-batch Brix drift z-score gauge in Flask alongside offline Evidently/KS tests (flagging shifted Brix at z = 2.39).'
      },
      {
        label: 'Testing & results',
        text: '6/6 pytest API checks pass; GradientBoostingRegressor achieves 0.1178 MAE and 0.9855 R² on the 1,200-sample synthetic test split.'
      },
      {
        label: 'Limitations',
        text: 'Trained and evaluated on 6,000 synthetic weighbridge-lab rows rather than real sugar-mill sensor telemetry.'
      }
    ]
  },
  {
    id: 'decrypt',
    name: 'DeCrypt',
    category: 'Security & Systems',
    status: 'COMPLETE',
    language: 'Python',
    repo: 'https://github.com/AllRock666/DeCrypt',
    publication: 'Published in IJSREM, April 2025 (initial IF + K-Means Bitcoin CLI)',
    screenshot: '/screenshots/decrypt.webp',
    screenshotAlt: 'DeCrypt 6-panel Bitcoin anomaly dashboard showing risk distribution, transaction amounts, HDBSCAN clusters, and KMeans profiles',
    desc: 'Bitcoin anomaly detector (IJSREM April 2025: Isolation Forest & K-Means CLI), extended after publication with a PyTorch Event Transformer, 28 behavioral features, and FastAPI streaming.',
    tech: 'Python, PyTorch, scikit-learn, FastAPI, HDBSCAN, ReportLab',
    metrics: [
      { value: '0.964 AUROC / 0.900 AP', label: '10-seed synthetic anomalies' },
      { value: '0.869 Recall@K', label: 'Batch fusion on synthetic anomalies' },
      { value: '+0.229 Recall@K', label: 'Streaming lift on injected cycles' }
    ],
    highlights: [
      'IJSREM paper scope: Isolation Forest anomaly scoring, K-Means clustering, and Bitcoin transaction pattern analysis.',
      'Extended after publication: 28 behavioral features, 2-layer PyTorch Masked Event Transformer, and FastAPI streaming.',
      'Negative result (extended after publication): shuffled-null permutation tests showed heuristic flow-graph features hurt AUROC (-0.0226).'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: 'Batch IF + EventTransformer percentile fusion (0.8/0.2) and 3-signal streaming profile, extended after publication with FastAPI & adapters.'
      },
      {
        label: 'Key decision',
        text: 'Excluded heuristic flow-graph features by default after shuffled-null tests produced more random edges (154–183) than real edges (137).'
      },
      {
        label: 'Testing & results',
        text: '10-seed synthetic/injected anomaly suite hit 0.964 AUROC and 0.869 Recall@K; 38/38 pytest checks pass (extended after publication).'
      },
      {
        label: 'Limitations',
        text: 'Calibrated on 2011–2014 Bitcoin records without fraud labels; Plaid, Alchemy, and Esplora adapters are fixture-tested only.'
      }
    ],
    year: '2025'
  },
  {
    id: 'scholia',
    name: 'Scholia',
    category: 'Web & Mobile',
    status: 'WIP',
    language: 'Dart',
    repo: '',
    desc: 'Offline study reader for Android: clip web pages, read them with math and code, annotate and revise.',
    tech: 'Flutter, Dart, Riverpod, Drift, SQLite FTS5',
    metrics: [
      { value: '10 site adapters', label: '+ generic HTML fallback parser' },
      { value: '16 Dart test files', label: 'SQLite FTS5, SM-2 & parser tests' },
      { value: 'Schema v5', label: '5 Drift tables + FTS5 index' }
    ],
    highlights: [
      'Clips technical pages via 10 site-specific adapters with KaTeX/MathML math and syntax-highlighted code.',
      'Runs sanitized SQLite FTS5 bm25() search and caches up to 40 raster/SVG images per page offline.',
      'Generates deterministic SM-2 flashcards plus manual formula cards, with JSON backup and Markdown export.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: 'Flutter + Riverpod + Drift (SQLite v5) app isolating I/O, share intents, and HTTP fetchers behind platform interfaces in lib/platform/.'
      },
      {
        label: 'Key decision',
        text: 'Keyed pages, notes, collections, flashcards, and image caches by md5(canonicalUrl) so re-clipping preserves annotations and SM-2 state.'
      },
      {
        label: 'Testing & results',
        text: '16 Dart test files cover URL normalization, block parsing, FTS5 query sanitization, SM-2 scheduling, backup/restore, and image pruning.'
      },
      {
        label: 'Limitations',
        text: 'Supports server-rendered HTML only (no PDFs or JS-only SPAs); inline <svg> icons are skipped and bot-protected sites block fetches.'
      }
    ]
  },
  {
    id: 'memoai',
    name: 'MemoAI',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'JavaScript / Python',
    repo: 'https://github.com/AllRock666/MemoAI',
    desc: 'Voice-first Alzheimer’s memory companion with ChromaDB semantic retrieval, sliding-window cognitive anomaly detection, multilingual UI, and caregiver Telegram alerts.',
    tech: 'React Native, Expo, FastAPI, Groq LLMs, Whisper, LLaVA, ChromaDB, n8n',
    metrics: [
      { value: '3 languages', label: 'English, Hindi & Marathi UI' },
      { value: '3 Groq models', label: 'Llama-3.1-70B, Whisper, LLaVA' },
      { value: '1–10 score', label: 'Telegram alert gated < 4' }
    ],
    highlights: [
      'Voice and text interaction backed by Groq Llama-3.1-70B, Whisper STT, and LLaVA photo extraction.',
      'Stores patient memories and a deduplicated people graph in ChromaDB with ChatML JSONL fine-tune export.',
      'Runs sliding-window cognitive anomaly detection with score-gated Telegram caregiver alerts via n8n.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: '6-screen Expo React Native app backed by FastAPI, ChromaDB vector collections, and n8n Telegram caregiver alert webhooks.'
      },
      {
        label: 'Key decision',
        text: 'Combined a zero-API heuristic pass (confusion markers, emotion tags, repetition) with Groq 70B clinical scoring before alerting.'
      },
      {
        label: 'Limitations',
        text: 'Depends on external Groq inference and lacks an automated backend/mobile test suite or clinical validation data.'
      }
    ],
    year: '2024'
  },
  {
    id: 'capsnet',
    name: 'CapsNETProject',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'Python',
    repo: 'https://github.com/AllRock666/CapsNETProject',
    screenshot: '/screenshots/capsnet.webp',
    screenshotAlt: 'CapsNETProject qualitative 3D audit comparing ground-truth sphere, cube, and cylinder voxels against collapsed checkpoint predictions',
    desc: 'Viewpoint-invariant 3D object reconstruction from multi-view 2D images using PyTorch Capsule Networks with dynamic routing and a 3D voxel decoder.',
    tech: 'Python, PyTorch, Capsule Networks, Dynamic Routing, ConvTranspose3d, scikit-image',
    metrics: [
      { value: '1.0000 val IoU', label: '3-class rotated w/ NormFix' },
      { value: '0.7286 vs 0.7123', label: 'Zero-leakage pose/scale IoU' },
      { value: '32³ / 64³ voxels', label: 'Marching Cubes .obj export' }
    ],
    highlights: [
      'MultiViewEncoder fuses 4-view 2D capsules via norm-based attention into a 32³ or 64³ 3D voxel decoder.',
      'Diagnosed capsule collapse in the 5-epoch checkpoint (0.7261 val IoU) outputting one constant sphere.',
      'Fixed dynamic routing with LayerNorm before Squash (NormFix) to beat CNN-Attention on pose generalization.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: 'PyTorch 2D CNN -> PrimaryCapsules -> 3-iteration dynamic routing -> view-norm attention -> ConvTranspose3d -> Marching Cubes .obj.'
      },
      {
        label: 'Key decision',
        text: 'Tested NormFix + ConvReduced because the 132M-param model overflowed 4 GB VRAM (9,966 MB); showed entropy loss alpha=0.3 hurt IoU.'
      },
      {
        label: 'Testing & results',
        text: 'Benchmark 1 reached 1.0000 IoU (norm 0.9547) vs 0.9213 CNN-Attention; zero-leakage Benchmark 2 hit 0.7286 vs 0.7123 (p = 0.0081).'
      },
      {
        label: 'Limitations',
        text: 'Ignores --data-root (synthetic spheres/cubes/cylinders only; cone/torus fall back to sphere) with single-seed runs and no ShapeNet data.'
      }
    ],
    year: '2026'
  },
  {
    id: 'proof-physical-capture',
    name: 'Proof of Physical Capture',
    category: 'Security & Systems',
    status: 'WIP',
    language: 'Python / Verilog',
    repo: '',
    note: 'code not yet public',
    desc: 'Python software emulation and incomplete, unsimulated Verilog RTL for per-frame ECDSA P-256 signing using a CMOS pixel fixed-pattern-noise PUF.',
    tech: 'Python, Verilog RTL, ECDSA P-256, SHA-256, PUF, Montgomery Ladder',
    metrics: [
      { value: '100/100 pass', label: 'OpenSSL SECP256R1 interop' },
      { value: '10,009/10,009', label: 'Solinas p256 math audit' },
      { value: '288-cycle ladder', label: 'Incomplete Verilog RTL FSM' }
    ],
    highlights: [
      'Bit-accurate Python emulation of PUF key derivation from pixel fixed-pattern noise, SHA-256, and ECDSA P-256.',
      'Incomplete, unsimulated Verilog RTL modules (solinas_alu.v, ecdsa_point_math.v, ecdsa_engine_top.v, sha256_core.v).',
      'Implements Solinas prime modulo reduction, scalar blinding, and Montgomery ladder point arithmetic.'
    ],
    moreDetails: [
      {
        label: 'Architecture',
        text: 'Python sensor pipeline (puf.py, sha256.py, ecdsa_engine.py) alongside incomplete RTL FSM and structural datapath placeholders.'
      },
      {
        label: 'Testing & results',
        text: '100/100 OpenSSL SECP256R1 interop checks, 100/100 tamper rejections, and 10,009/10,009 Solinas modulo checks passed in Python.'
      },
      {
        label: 'Limitations',
        text: 'Verilog RTL is incomplete (XOR/shift placeholder datapaths) and unsimulated; Python blinding loops leak bit-length timing (p = 5.36e-16).'
      }
    ],
    year: '2026'
  },
  {
    id: 'certiwipe',
    name: 'CertiWipe',
    category: 'Security & Systems',
    status: 'COMPLETE',
    language: 'Python',
    repo: 'https://github.com/AllRock666/CertiWipe',
    desc: 'Storage Analyzer & Erasure Verification Tool providing drive sanitization compliant with NIST SP 800-88 Rev. 1, signed digital erasure certificates, and a Flask + SQLite verification server.',
    tech: 'Python, Cryptography (RSA-2048, SHA-256), Flask, SQLite, Tkinter, ReportLab',
    metrics: [
      { value: 'NIST SP 800-88', label: 'Rev. 1 media sanitization' },
      { value: 'RSA-2048 / SHA-256', label: 'Signed JSON & QR PDF certs' }
    ],
    highlights: [
      'NIST SP 800-88 Rev. 1 media sanitization with graphical storage heatmap analysis in Tkinter.',
      'Generates RSA-2048 / SHA-256 signed erasure certificates in JSON and QR-coded PDF formats.',
      'Flask + SQLite verification server enabling third-party QR verification of wipe certificates.'
    ],
    year: '2024'
  },
  {
    id: 'rpg-engine',
    name: 'Tile-based RPG Engine',
    category: 'Game Dev',
    status: 'COMPLETE',
    language: 'Java',
    repo: 'https://github.com/AllRock666/tile-based-rpg-engine',
    desc: 'A Java 2D top-down RPG built with javax.swing featuring tile-based movement, randomized NPC wandering AI, centralized collision detection, player-centered camera scrolling, and interactable world objects.',
    tech: 'Java, Swing, OOP',
    metrics: [
      { value: '60 FPS loop', label: 'Delta-time JPanel thread' },
      { value: '50×50 tilemap', label: 'Viewport-culled renderer' }
    ],
    highlights: [
      '60 FPS delta-time game loop inside a JPanel Runnable thread.',
      '50x50 world tilemap renderer drawing only tiles visible inside the player viewport.',
      'Centralized tile/object collision checks with Entity and SuperObject inheritance hierarchies.'
    ],
    year: '2023'
  }
];
