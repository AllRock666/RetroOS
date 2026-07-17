import React, { useState } from 'react';

const projectsData = [
  {
    name: 'DeCrypt',
    status: 'COMPLETE',
    language: 'Python',
    difficulty: 'BEGINNER',
    repo: 'https://github.com/AllRock666/DeCrypt',
    demo: '#',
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
  }
];

const Projects: React.FC<{ openWindow?: (id: string) => void }> = ({ openWindow }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const proj = projectsData[selectedIdx];

  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: 'var(--font-sans)', margin: '-10px' }}>
      {/* Sidebar List */}
      <div className="win98-sunken" style={{ width: '200px', backgroundColor: '#ffffff', padding: '10px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ color: '#000', textAlign: 'center', marginBottom: '15px', borderBottom: '1px solid #c0c0c0', paddingBottom: '5px' }}>Projects</h3>
        <ul style={{ listStyleType: 'none', padding: 0, margin: 0, flex: 1 }}>
          {projectsData.map((p, i) => (
            <li 
              key={i} 
              onClick={() => setSelectedIdx(i)}
              style={{
                cursor: 'pointer',
                padding: '4px 5px',
                marginBottom: '2px',
                backgroundColor: selectedIdx === i ? '#000080' : 'transparent',
                color: selectedIdx === i ? '#fff' : '#000',
                border: selectedIdx === i ? '1px dotted #fff' : '1px solid transparent',
                fontSize: '12px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
              title={p.name}
            >
              {p.name === 'DeCrypt' ? '⭐ ' : '📁 '}{p.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content Pane */}
      <div style={{ flex: 1, padding: '20px', backgroundColor: '#c0c0c0', position: 'relative', overflowY: 'auto' }}>
        <h2 style={{ color: '#000', marginBottom: '10px', fontWeight: 'bold' }}>{proj.name}</h2>
        
        <table style={{ width: '100%', fontSize: '13px', marginBottom: '20px', borderCollapse: 'collapse', color: '#000' }}>
          <tbody>
            <tr>
              <td style={{ width: '120px', padding: '5px 0', fontWeight: 'bold' }}>Status:</td>
              <td style={{ padding: '5px 0' }}>{proj.status}</td>
            </tr>
            <tr>
              <td style={{ padding: '5px 0', fontWeight: 'bold' }}>Language:</td>
              <td style={{ padding: '5px 0' }}>{proj.language}</td>
            </tr>
            <tr>
              <td style={{ padding: '5px 0', fontWeight: 'bold' }}>Difficulty:</td>
              <td style={{ padding: '5px 0' }}>{proj.difficulty}</td>
            </tr>
            <tr>
              <td style={{ padding: '5px 0', fontWeight: 'bold' }}>Tech Stack:</td>
              <td style={{ padding: '5px 0' }}>{proj.tech}</td>
            </tr>
          </tbody>
        </table>

        <div className="win98-sunken" style={{ 
          padding: '15px', 
          minHeight: '100px',
          marginBottom: '20px',
          lineHeight: '1.4',
          fontSize: '13px',
          color: '#000'
        }}>
          {proj.desc}
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button className="win98-button" style={{ padding: '5px 15px' }} onClick={() => window.open(proj.repo, '_blank')}>
            Open GitHub Repository
          </button>
          {proj.name === 'DeCrypt' && (
            <button className="win98-button" style={{ padding: '5px 15px', color: '#ff0000' }} onClick={() => openWindow && openWindow('decrypt')}>
              Execute Demo
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;

