import { osVFS } from './VFS';

const projectsData = [
  {
    name: 'DeCrypt',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'BEGINNER',
    repo: 'https://github.com/AllRock666/DeCrypt',
    demo: 'DECRYPT.EXE',
    desc: '⭐ MY VERY FIRST PROJECT! ⭐ An early exploration into cryptography and decryption algorithms. This CLI tool allows users to encrypt and decrypt sensitive payloads. It served as a foundational project for understanding cryptographic principles and basic software engineering.',
    tech: 'Python, Cryptography'
  },
  {
    name: 'Proof of Physical Capture',
    status: 'WIP',
    language: 'Hardware / Software',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/Proof-of-Physical-Capture',
    demo: '#',
    desc: 'An experimental project exploring physical capture proofs and cryptographic verification. Focuses on integrating hardware constraints with software validation protocols to ensure a device is physically present and untampered.',
    tech: 'Hardware/Software Integration'
  },
  {
    name: 'MemoAI',
    status: 'COMPLETE',
    language: 'JavaScript / Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/MemoAI',
    demo: '#',
    desc: '🧠 An AI-powered Alzheimer’s memory companion. Features include voice/text interaction, memory retrieval, cognitive anomaly detection, multilingual support, caregiver monitoring, and structured patient data collection for personalized memory assistance.',
    tech: 'React Native, FastAPI, Groq LLMs, ChromaDB'
  },
  {
    name: 'Kubernetes Attack Path Visualizer',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'EXTREME',
    repo: 'https://github.com/AllRock666/Kubernetes-Attack-Path-Visualizer',
    demo: '#',
    desc: 'Graph-based Kubernetes security CLI. Models cluster state as a directed acyclic graph using NetworkX, then runs BFS (blast radius), Dijkstra (shortest attack path), and DFS (cycle detection) to surface hidden multi-hop RBAC privilege escalation chains. Outputs a PDF Kill Chain Report with risk scores.',
    tech: 'NetworkX, BFS/DFS/Dijkstra, Kubernetes API'
  },
  {
    name: 'Tile-based RPG Engine',
    status: 'COMPLETE',
    language: 'Java',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/tile-based-rpg-engine',
    demo: '#',
    desc: 'A robust Java-based 2D top-down RPG engine. Features include a dynamic tile-based movement system, autonomous NPC AI, real-time collision detection, camera scrolling mechanics, and interactive environmental objects.',
    tech: 'Java Swing, OOP'
  },
  {
    name: 'CertiWipe',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/CertiWipe',
    demo: '#',
    desc: 'An advanced Storage Analyzer & Erasure Verification Tool. Provides highly secure drive wiping compliant with NIST SP 800-88 Rev. 1. Automatically generates cryptographically signed (RSA-2048/SHA-256) digital certificates. Includes a Tkinter GUI and a Flask-based verification server.',
    tech: 'Python, RSA Crypto, Flask, Tkinter'
  },
  {
    name: 'Associative-Memory-QA',
    status: 'WIP',
    language: 'Python',
    difficulty: 'HARD',
    repo: 'https://github.com/AllRock666/Associative-Memory-QA',
    demo: '#',
    desc: 'A production-ready QA system replacing traditional RAG with energy-minimization-based associative memory retrieval. Built using Modern Hopfield Networks for querying long documents. Features multi-query fusion, noise handling, query expansion, and a Streamlit interface.',
    tech: 'Python, ML, Modern Hopfield Networks, Streamlit'
  },
  {
    name: 'CapsNETProject',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'EXTREME',
    repo: 'https://github.com/AllRock666/CapsNETProject',
    demo: '#',
    desc: 'Implementation and experiments with Capsule Networks (CapsNet) for advanced image recognition. Includes comprehensive training and inference pipelines designed to overcome the spatial relationship limitations of traditional Convolutional Neural Networks.',
    tech: 'Python, Deep Learning, CapsNet'
  },
  {
    name: 'Campaign Poster Generator',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/Geminiapi',
    demo: '#',
    desc: 'An AI-powered restaurant campaign poster generator leveraging Google Gemini. Built with Streamlit for a fast, interactive web interface, allowing users to rapidly prototype marketing materials.',
    tech: 'Python, Streamlit, Google Gemini API'
  },
  {
    name: 'Plaxonic Technical Services',
    status: 'COMPLETE',
    language: 'TypeScript',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/yash-bhai',
    demo: '#',
    desc: 'A professional, minimalistic website for Plaxonic Technical Services - a women-led IT staffing, managed services, and RPA automation company. Features a mobile-first responsive design, modern typography, and WCAG AA accessible components.',
    tech: 'Next.js, React, Tailwind CSS, Radix UI'
  },
  {
    name: 'Dev Atlas',
    status: 'WIP',
    language: 'Dart',
    difficulty: 'MEDIUM',
    repo: 'https://github.com/AllRock666/dev_atlas',
    demo: '#',
    desc: 'A mobile application serving as a comprehensive tool and atlas for developers. Built cross-platform to provide easy access to learning resources and developer-centric maps.',
    tech: 'Flutter, Dart'
  }
];

export function seedProjects() {
  osVFS.makeDir('C:\\Projects');
  
  for (const proj of projectsData) {
    const safeName = proj.name.replace(/[^a-zA-Z0-9- ]/g, '').trim();
    const folderPath = `C:\\Projects\\${safeName}`;
    osVFS.makeDir(folderPath);
    
    const infoText = `
Project Name: ${proj.name}
Status: ${proj.status}
Difficulty: ${proj.difficulty}
Language: ${proj.language}
Tech Stack: ${proj.tech}

Description:
${proj.desc}

GitHub Repo: ${proj.repo}
    `.trim();
    
    osVFS.writeFile(`${folderPath}\\INFO.TXT`, infoText);
    
    if (proj.demo && proj.demo !== '#') {
      osVFS.writeFile(`${folderPath}\\RUN_DEMO.EXE`, `shortcut:${proj.demo}`);
    }
  }

  // Add hidden files & easter eggs
  osVFS.writeFile('C:\\SECRET\\dreams.txt', 'Build something people remember.\n\nContribute to open source.\n\nWork on systems software.\n\nPublish research.\n\nNever stop learning.');
  osVFS.writeFile('C:\\SECRET\\unfinished_ideas.md', '# Unfinished Ideas\n- OS in browser\n- Reverse engineered game server\n- Custom TCP stack');
  osVFS.writeFile('C:\\SECRET\\future_projects.todo', '[ ] Write a custom bootloader\n[ ] Build a mechanical keyboard from scratch');
  osVFS.writeFile('C:\\SECRET\\notes_3am.txt', 'Why do pointers in C feel more intuitive than references in C++?');
  osVFS.writeFile('C:\\SECRET\\dont_open.reg', 'Windows Registry Editor Version 5.00\n\n[HKEY_CURRENT_USER\\Software\\RetroOS]\n"DebugMode"=dword:00000001');

  osVFS.writeFile('C:\\TODO.TXT', 'Learn Rust properly\n\nMaster Kubernetes\n\nBuild a compiler\n\nReverse engineer real software\n\nContribute to Linux\n\nRead more philosophy\n\nRead more research papers');
  osVFS.writeFile('C:\\404.TXT', 'The file you\'re looking for\neither never existed\n\nor\n\nyou forgot to commit it.');
  
  osVFS.writeFile('C:\\SYSTEM\\PHILOSOPHY.TXT', '"Understand systems before abstractions."\n\n"Convenience should never replace curiosity."\n\n"The best programmers read code they didn\'t write."\n\n"Technology changes fast. Fundamentals don\'t."\n\n"Every abstraction leaks eventually."');
}
