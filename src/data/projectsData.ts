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
}

export const projectsData: ProjectItem[] = [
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
    repo: '',
    desc: 'Checks security scanner alerts by running proofs of concept in a Docker sandbox and judging them with deterministic oracles.',
    tech: 'Python, Docker, LLMs, OWASP ZAP, Nuclei, Semgrep',
    highlights: [
      'Isolated lab network, read-only containers and dropped capabilities',
      'Four-configuration ablation study, repeated 3 times',
      'On a 20-finding benchmark: 100% precision and recall, 88.1% strict false-positive reduction'
    ]
  },
  {
    id: 'k8s-attack-path',
    name: 'Kubernetes Attack Path Visualizer',
    category: 'Security & Systems',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'EXTREME',
    repo: 'https://github.com/AllRock666/Kubernetes-Attack-Path-Visualizer',
    desc: 'Graph-based Kubernetes security CLI. Models cluster state as a directed acyclic graph using NetworkX, then runs BFS (blast radius), Dijkstra (shortest attack path), and DFS (cycle detection) to surface hidden multi-hop RBAC privilege escalation chains. Outputs an automated PDF Kill Chain Report with risk scores.',
    tech: 'Python, NetworkX, Graph Theory (BFS/DFS/Dijkstra), Kubernetes API, ReportLab',
    highlights: [
      'Transforms raw cluster RBAC policies into interactive DAG representations',
      'Surfaces multi-hop privilege escalation vectors before attackers can exploit them',
      'Generates automated executive-ready PDF Kill Chain audit reports with CVSS risk scores'
    ],
    year: '2024'
  },
  {
    id: 'caneccs-mlops',
    name: 'CaneCCS-MLOps',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'HARD',
    repo: '',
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
    repo: '',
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
    repo: 'https://github.com/AllRock666/Scholia',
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
    desc: '🧠 An AI-powered Alzheimer’s memory companion designed for patients and caregivers. Features include voice/text natural interaction, semantic memory retrieval via vector databases, cognitive anomaly detection, multilingual conversational support, caregiver dashboards, and structured patient data collection.',
    tech: 'React Native, FastAPI, Groq LLMs, ChromaDB, Whisper API, Vector Embeddings',
    highlights: [
      'Real-time low-latency voice assistance powered by Groq LPU inference',
      'Semantic long-term memory retrieval using ChromaDB vector database',
      'Proactive cognitive anomaly and mood degradation detection alerts for caregivers'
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
    desc: 'An advanced Storage Analyzer & Secure Erasure Verification Tool. Provides cryptographic drive wiping compliant with NIST SP 800-88 Rev. 1 sanitization standards. Automatically generates cryptographically signed (RSA-2048 / SHA-256) tamper-proof digital certificates. Includes both a Tkinter GUI and a Flask-based verification server.',
    tech: 'Python, Cryptography (RSA-2048, SHA-256), Flask, Tkinter, Low-Level Storage I/O',
    highlights: [
      'NIST SP 800-88 Rev. 1 compliant multi-pass storage sector sanitization',
      'Automated RSA-2048 digital signature generation for non-repudiation proof of wipe',
      'Standalone verification server validating certificate integrity and cryptographic checksums'
    ],
    year: '2024'
  },
  {
    id: 'associative-memory-qa',
    name: 'Associative-Memory-QA',
    category: 'AI & ML',
    status: 'WIP',
    language: 'Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/Associative-Memory-QA',
    desc: 'A research-grade question-answering system replacing traditional vector RAG with energy-minimization-based associative memory retrieval. Built using Modern Hopfield Networks for querying long, complex documents with high noise tolerance, multi-query fusion, query expansion, and an interactive Streamlit UI.',
    tech: 'Python, PyTorch, Modern Hopfield Networks, Energy Models, Streamlit, NLP',
    highlights: [
      'Substitutes heuristic cosine RAG with continuous energy-minimization Hopfield dynamics',
      'Exceptional noise resistance and robust retrieval over long context documents',
      'Multi-query fusion engine with real-time energy landscape visualization'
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
    desc: 'Implementation and rigorous empirical experiments with Capsule Networks (CapsNet) with Dynamic Routing between capsules for advanced spatial image recognition. Designed to overcome the affine transformation and spatial relationship blindness of standard Convolutional Neural Networks.',
    tech: 'Python, PyTorch / TensorFlow, Capsule Networks, Dynamic Routing, Computer Vision',
    highlights: [
      'Custom implementation of Sabour & Hinton dynamic routing algorithm',
      'Vector output capsules preserving equivariance, position, scale, and orientation',
      'Comprehensive benchmark analysis against traditional CNNs under affine perturbations'
    ],
    year: '2023'
  },
  {
    id: 'rpg-engine',
    name: 'Tile-based RPG Engine',
    category: 'Game Dev',
    status: 'COMPLETE',
    language: 'Java',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/tile-based-rpg-engine',
    desc: 'A robust 2D top-down tile-based RPG engine built from scratch in Java without third-party game frameworks. Features include a deterministic tile-grid movement system, stateful autonomous NPC AI, real-time collision detection, smooth camera scrolling with deadzones, and interactive environmental triggers.',
    tech: 'Java, Swing/AWT, 2D Graphics Engine, OOP Architecture, Custom Game Loop',
    highlights: [
      'Custom 60 FPS fixed-timestep game loop with interpolation rendering',
      'Grid coordinate collision resolution with tilemap layer rendering',
      'Autonomous NPC patrol algorithms and extensible entity-component architecture'
    ],
    year: '2023'
  },
  {
    id: 'proof-physical-capture',
    name: 'Proof of Physical Capture',
    category: 'Security & Systems',
    status: 'WIP',
    language: 'Hardware / Software',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/Proof-of-Physical-Capture',
    desc: 'An experimental security protocol exploring physical capture proofs and cryptographic sensor verification. Focuses on tightly coupling embedded hardware constraints with software validation protocols to guarantee that a hardware device is physically present, un-spoofed, and untampered.',
    tech: 'Hardware/Software Co-design, C++, Embedded Systems, Cryptographic Attestation',
    highlights: [
      'Hardware-bound cryptographic challenge-response validation protocol',
      'Anti-tamper sensor fusion detecting physical intrusion and probing attacks',
      'Zero-trust hardware attestation pipeline for remote environments'
    ],
    year: '2024'
  },
  {
    id: 'campaign-poster-generator',
    name: 'Campaign Poster Generator',
    category: 'AI & ML',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/Geminiapi',
    desc: 'An AI-powered automated marketing campaign and promotional poster generator leveraging Google Gemini multimodal models. Built with Streamlit for an interactive, rapid-prototyping interface allowing businesses to produce branded creatives and promotional copy in seconds.',
    tech: 'Python, Google Gemini API, Streamlit, Multimodal AI, Pillow',
    highlights: [
      'Dynamic multi-modal prompt engineering leveraging Google Gemini Pro / Flash',
      'Real-time graphic layout generation and high-resolution typography synthesis',
      'Interactive parameter controls for tone, brand guidelines, and visual styles'
    ],
    year: '2024'
  },
  {
    id: 'plaxonic',
    name: 'Plaxonic Technical Services',
    category: 'Web & Mobile',
    status: 'COMPLETE',
    language: 'TypeScript',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/yash-bhai',
    desc: 'A modern, minimalistic production web platform developed for Plaxonic Technical Services — a women-led IT staffing, managed services, and RPA automation enterprise. Features mobile-first responsive architecture, fluid micro-interactions, modern typography, and strict WCAG AA accessibility compliance.',
    tech: 'Next.js, React, TypeScript, Tailwind CSS, Radix UI, Framer Motion',
    highlights: [
      'Performant server-side rendering (SSR) with 100/100 Lighthouse performance metrics',
      'Accessible Radix UI primitives with WCAG AA compliance and smooth micro-interactions',
      'Modular enterprise architecture designed for seamless client content updates'
    ],
    year: '2024'
  }
];
