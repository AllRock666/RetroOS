export interface ProjectItem {
  id: string;
  name: string;
  category: 'Security & Systems' | 'AI & ML' | 'Game Dev' | 'Web & Mobile';
  status: 'COMPLETE' | 'WIP';
  language: string;
  difficulty: 'BEGINNER' | 'MEDIUM' | 'HARD' | 'EXTREME';
  repo: string;
  desc: string;
  tech: string;
  highlights: string[];
  year?: string;
  publication?: string;
  featured?: boolean;
  note?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'associative-memory-qa',
    name: 'Associative-Memory-QA',
    category: 'AI & ML',
    status: 'WIP',
    language: 'Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/Associative-Memory-QA',
    featured: true,
    desc: 'Research study and RAG application testing whether modern Hopfield networks improve multi-hop and bitemporal legal retrieval.',
    tech: 'Python, PyTorch, Sentence-Transformers, FastAPI, Streamlit, rank-bm25, MLflow',
    highlights: [
      'Benchmarked on HotpotQA, MuSiQue and 2WikiMultiHopQA with bootstrap confidence intervals and multiple-comparison correction',
      'Reranked first hop beat the strongest baseline on All@10 retrieval rate: 85.0 vs 79.7, 37.0 vs 30.3 and 64.0 vs 60.7 (%) on the three datasets',
      'Negative result: Hopfield soft readout gave no gain over hard argmax on All@10 (Holm p = 1.0 across all three datasets)'
    ],
    year: '2024'
  },
  {
    id: 'decrypt',
    name: 'DeCrypt',
    category: 'Security & Systems',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/DeCrypt',
    publication: 'Published in IJSREM, April 2025',
    desc: 'Python CLI tool for analyzing Bitcoin transaction CSV data to detect potential fraud and anomalous address behavior. Extracts behavioral, temporal, and directed-graph network features, applies Isolation Forest anomaly detection and KMeans clustering, and generates multi-plot visualizations and PDF risk reports.',
    tech: 'Python, pandas, NumPy, scikit-learn, NetworkX, Matplotlib, Seaborn, ReportLab',
    highlights: [
      'Extracts behavioral and temporal address statistics plus directed transaction graph metrics (in/out degree centrality, clustering coefficient, weighted degrees, and PageRank)',
      'Detects suspicious addresses with Isolation Forest (0–100 risk scores) and clusters address behavior using KMeans with elbow estimation',
      'Generates a 6-panel Matplotlib/Seaborn pattern plot (PNG) and a ReportLab PDF report listing summary statistics and top 20 high-risk addresses'
    ],
    year: '2025'
  },
  {
    id: 'veripoc',
    name: 'VeriPoC',
    category: 'Security & Systems',
    status: 'WIP',
    language: 'Python',
    difficulty: 'EXTREME',
    repo: 'https://github.com/AllRock666/veripoc',
    desc: 'Checks security scanner alerts by running proofs of concept in a Docker sandbox and judging them with deterministic oracles.',
    tech: 'Python, Docker, LLMs, OWASP ZAP, Nuclei, Semgrep',
    highlights: [
      'Isolated lab network, read-only containers and dropped capabilities',
      'Four-configuration ablation study, repeated 3 times',
      'On a 20-finding benchmark: 100% precision and recall, 88.1% strict false-positive reduction'
    ]
  },
  {
    id: 'caneccs-mlops',
    name: 'CaneCCS-MLOps',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/CaneCCS-MLOps-Sugarcane-CCS-Prediction-with-a-CI-CD-Pipeline-and-ML-Monitoring',
    desc: 'End-to-end MLOps pipeline that predicts Commercial Cane Sugar % for sugarcane batches, trained on synthetic weighbridge-lab data.',
    tech: 'scikit-learn, Flask, MLflow, Evidently, Jenkins, Docker, Prometheus, Grafana',
    highlights: [
      '7-stage Jenkins pipeline from checkout to smoke test',
      'Live Brix drift z-score with Prometheus alerts and a 6-panel Grafana dashboard',
      'Gradient boosting model: MAE 0.118, R² 0.986 on synthetic test data'
    ]
  },
  {
    id: 'floorviz',
    name: 'FloorViz',
    category: 'Web & Mobile',
    status: 'COMPLETE',
    language: 'Python / JavaScript',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/FloorViz',
    desc: 'Turns 2D floor plans (DXF, images, PDF) into interactive 3D models with browser and VR walkthroughs.',
    tech: 'Python, FastAPI, OpenCV, ezdxf, Three.js, WebXR, Docker',
    highlights: [
      'Detects walls, rooms and openings from both vector CAD and raster plans',
      'Pairs double lines into walls and segments rooms by flood fill',
      'First-person room tour with minimap, WebXR and gamepad support'
    ]
  },
  {
    id: 'scholia',
    name: 'Scholia',
    category: 'Web & Mobile',
    status: 'WIP',
    language: 'Dart',
    difficulty: 'HARD',
    repo: '',
    desc: 'Offline study reader for Android: clip web pages, read them with math and code, annotate and revise.',
    tech: 'Flutter, Dart, Riverpod, Drift, SQLite FTS5',
    highlights: [
      '10 site-specific parsers plus a generic fallback',
      'SM-2 spaced repetition with deterministic flashcard generation',
      'No ads, analytics or accounts; GPL-3.0-or-later'
    ]
  },
  {
    id: 'memoai',
    name: 'MemoAI',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'JavaScript / Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/MemoAI',
    desc: '🧠 An AI-powered Alzheimer’s memory companion designed for patients and caregivers. Features include voice/text interaction, semantic memory retrieval via ChromaDB, sliding-window cognitive anomaly detection, multilingual support (English, Hindi, Marathi), caregiver Telegram alerts via n8n, and JSONL patient data export.',
    tech: 'React Native, Expo, FastAPI, Groq LLMs, Whisper, LLaVA, ChromaDB, n8n',
    highlights: [
      'Voice and text interaction backed by Groq Llama-3.1-70B, Whisper STT, and LLaVA photo memory extraction',
      'Semantic memory and people graph stored in ChromaDB with structured JSONL session export for fine-tuning',
      'Sliding-window cognitive anomaly detection with score-gated Telegram caregiver alerts via n8n'
    ],
    year: '2024'
  },
  {
    id: 'certiwipe',
    name: 'CertiWipe',
    category: 'Security & Systems',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/CertiWipe',
    desc: 'Storage Analyzer & Erasure Verification Tool providing drive sanitization compliant with NIST SP 800-88 Rev. 1. Generates RSA-2048 / SHA-256 signed digital erasure certificates (JSON and QR-coded PDF), with a Tkinter GUI and a Flask + SQLite verification server.',
    tech: 'Python, Cryptography (RSA-2048, SHA-256), Flask, SQLite, Tkinter, ReportLab',
    highlights: [
      'NIST SP 800-88 Rev. 1 media sanitization with graphical storage heatmap analysis in Tkinter',
      'Generates RSA-2048 / SHA-256 signed erasure certificates in JSON and QR-coded PDF formats',
      'Flask + SQLite verification server enabling third-party QR verification of wipe certificates'
    ],
    year: '2024'
  },
  {
    id: 'capsnet',
    name: 'CapsNETProject',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'EXTREME',
    repo: 'https://github.com/AllRock666/CapsNETProject',
    desc: 'Viewpoint-invariant 3D object reconstruction from multi-view 2D images using PyTorch Capsule Networks with dynamic routing and a 3D convolutional voxel decoder exporting Wavefront .obj meshes via Marching Cubes.',
    tech: 'Python, PyTorch, Capsule Networks, Dynamic Routing, ConvTranspose3d, scikit-image',
    highlights: [
      'MultiViewEncoder fuses 2D view capsules via norm-based attention into a 32³ or 64³ 3D voxel decoder',
      'Diagnosed capsule collapse in the initial 5-epoch checkpoint (0.7261 val IoU) and fixed dynamic routing with LayerNorm before Squash',
      'Controlled synthetic benchmarks: 1.0000 IoU on rotated 3-class shapes and 0.7286 vs 0.7123 CNN-Attention IoU on pose/scale generalization'
    ],
    year: '2026'
  },
  {
    id: 'rpg-engine',
    name: 'Tile-based RPG Engine',
    category: 'Game Dev',
    status: 'COMPLETE',
    language: 'Java',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/tile-based-rpg-engine',
    desc: 'A Java 2D top-down RPG built with javax.swing featuring tile-based movement, randomized NPC wandering AI, centralized collision detection, player-centered camera scrolling, and interactable world objects.',
    tech: 'Java, Swing, OOP',
    highlights: [
      '60 FPS delta-time game loop inside a JPanel Runnable thread',
      '50x50 world tilemap renderer drawing only tiles visible inside the player viewport',
      'Centralized tile/object collision checks with Entity and SuperObject inheritance hierarchies'
    ],
    year: '2023'
  },
  {
    id: 'proof-physical-capture',
    name: 'Proof of Physical Capture',
    category: 'Security & Systems',
    status: 'WIP',
    language: 'Python / Verilog',
    difficulty: 'EXTREME',
    repo: '',
    note: 'code not yet public',
    desc: 'Python software emulation and synthesizable Verilog RTL for an in-sensor cryptographic pipeline performing per-frame ECDSA P-256 signing using a CMOS pixel fixed-pattern-noise PUF.',
    tech: 'Python, Verilog RTL, ECDSA P-256, SHA-256, PUF, Montgomery Ladder',
    highlights: [
      'Bit-accurate Python emulation of PUF key derivation from pixel fixed-pattern noise, pipelined SHA-256 hashing, and constant-time Montgomery ladder ECDSA P-256 signing',
      'Synthesizable Verilog RTL modules (solinas_alu.v, ecdsa_point_math.v, ecdsa_engine_top.v, sha256_core.v) with verification testbenches',
      'Implements Solinas prime modulo reduction and scalar blinding for NIST P-256 side-channel mitigation'
    ],
    year: '2026'
  }
];
