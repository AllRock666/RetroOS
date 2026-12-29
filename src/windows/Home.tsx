import React, { useState, useEffect } from 'react';
import { projectsData } from '../data/projectsData';
import { useResumeAvailable, RESUME_PDF_PATH } from '../utils/useResumeAvailable';

interface HomeProps {
  openWindow?: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ openWindow }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const resumeAvailable = useResumeAvailable();

  useEffect(() => {
    const int = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(int);
  }, []);

  const quotes = [
    "Understand systems before abstractions.",
    "Convenience should never replace curiosity.",
    "The best programmers read code they didn't write.",
    "There is no place like 127.0.0.1",
    "640K ought to be enough for anybody."
  ];

  const [randomQuote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)]);
  const projectCount = projectsData.length;

  return (
    <div style={{ padding: '12px', fontFamily: 'var(--font-sans)', color: '#000', overflowY: 'auto', height: '100%' }}>
      {/* Neocities Marquee Banner */}
      <div
        className="retro-marquee"
        style={{
          background: '#000080',
          color: '#ffff00',
          padding: '4px 0',
          border: '1px solid #000',
          boxShadow: 'inset 1px 1px 0px #fff, inset -1px -1px 0px #808080',
          marginBottom: '12px'
        }}
      >
        <div className="retro-marquee-content">
          ★ WELCOME TO NIRANJAN'S CYBERSPACE ★ {projectCount} PROJECTS CURRENTLY LOADED ★ BEST VIEWED IN 1024x768 ★ UNDER CONSTRUCTION ★
        </div>
      </div>

      {/* Header ASCII / Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '12px', flexWrap: 'wrap' }}>
        <pre
          style={{
            color: '#000080',
            fontFamily: 'monospace',
            fontSize: '11px',
            lineHeight: '1.1',
            margin: 0
          }}
        >
{`
██╗███╗   ██╗██╗████████╗
██║████╗  ██║██║╚══██╔══╝
██║██╔██╗ ██║██║   ██║   
██║██║╚██╗██║██║   ██║   
██║██║ ╚████║██║   ██║   
╚═╝╚═╝  ╚═══╝╚═╝   ╚═╝   
`}
        </pre>
        <div>
          <h2 style={{ margin: 0, fontSize: '18px', color: '#000080' }}>NIRANJAN AMBI</h2>
          <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#333' }}>
            Systems, Cybersecurity, Low-level & AI Engineer
          </p>
          <div style={{ fontSize: '11px', color: '#555', marginTop: '4px' }}>
            📍 Kolhapur, India | GitHub: <b>@AllRock666</b>
          </div>
        </div>
      </div>

      {/* Primary Call to Action: PROJECTS & QUICK VIEW */}
      <div
        className="win98-sunken"
        style={{
          padding: '12px',
          backgroundColor: '#fffae6',
          marginBottom: '14px',
          border: '2px solid #808080',
          textAlign: 'center'
        }}
      >
        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#000080', marginBottom: '6px' }}>
          🚀 Explore My Portfolio & Engineering Work
        </div>
        <p style={{ fontSize: '12px', margin: '0 0 10px 0', color: '#444' }}>
          Browse {projectCount} projects spanning Security & Systems, AI & ML, Web & Mobile, and Game Dev.
        </p>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="win98-button"
            onClick={() => openWindow && openWindow('PROJECTS.EXE')}
            style={{
              padding: '6px 16px',
              fontSize: '13px',
              fontWeight: 'bold',
              backgroundColor: '#000080',
              color: '#ffffff',
              boxShadow: '2px 2px 0px #000'
            }}
          >
            📁 OPEN PROJECTS.EXE ({projectCount}) ➔
          </button>
          <button
            className="win98-button"
            onClick={() => openWindow && openWindow('QUICKVIEW.EXE')}
            style={{
              padding: '6px 14px',
              fontSize: '13px',
              fontWeight: 'bold',
              boxShadow: '2px 2px 0px #000'
            }}
          >
            ⚡ Quick View
          </button>
          {resumeAvailable && (
            <a
              href={RESUME_PDF_PATH}
              download="Niranjan_Ambi_Resume.pdf"
              className="win98-button"
              style={{
                padding: '6px 14px',
                fontSize: '13px',
                fontWeight: 'bold',
                textDecoration: 'none',
                color: '#000',
                display: 'inline-flex',
                alignItems: 'center',
                boxShadow: '2px 2px 0px #000'
              }}
            >
              📄 Resume PDF
            </a>
          )}
          <a
            href="/"
            className="win98-button"
            style={{
              padding: '6px 12px',
              fontSize: '12px',
              textDecoration: 'none',
              color: '#000',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            ← Back to /
          </a>
        </div>
      </div>

      {/* Quick Launch Buttons */}
      <div style={{ marginBottom: '14px' }}>
        <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '6px', color: '#000' }}>
          Quick Navigation:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
          <button
            className="win98-button"
            style={{ padding: '6px', fontSize: '11px', textAlign: 'center' }}
            onClick={() => openWindow && openWindow('ABOUT.TXT')}
          >
            👤 About Me
          </button>
          <button
            className="win98-button"
            style={{ padding: '6px', fontSize: '11px', textAlign: 'center' }}
            onClick={() => openWindow && openWindow('SKILLS.SYS')}
          >
            🛠 Skills Meter
          </button>
          <button
            className="win98-button"
            style={{ padding: '6px', fontSize: '11px', textAlign: 'center' }}
            onClick={() => openWindow && openWindow('TERMINAL.EXE')}
          >
            💻 MS-DOS Prompt
          </button>
          <button
            className="win98-button"
            style={{ padding: '6px', fontSize: '11px', textAlign: 'center' }}
            onClick={() => openWindow && openWindow('CONTACT.EXE')}
          >
            📬 Contact
          </button>
          <button
            className="win98-button"
            style={{ padding: '6px', fontSize: '11px', textAlign: 'center' }}
            onClick={() => openWindow && openWindow('LINKS.HTM')}
          >
            🌐 Hyperlinks
          </button>
          <button
            className="win98-button"
            style={{ padding: '6px', fontSize: '11px', textAlign: 'center' }}
            onClick={() => openWindow && openWindow('EXPLORER.EXE')}
          >
            🗂 File Explorer
          </button>
        </div>
      </div>

      {/* Current Status */}
      <div style={{ fontSize: '12px', marginBottom: '12px' }}>
        <b>Current Status:</b>
        <ul style={{ paddingLeft: '20px', margin: '4px 0 0 0', lineHeight: '1.4' }}>
          <li>Building resilient low-level software & AI tools</li>
          <li>Researching Kubernetes RBAC security & attack path visualizers</li>
          <li>Studying energy-based Hopfield associative memory retrieval</li>
          <li>Refining this Neocities retro desktop portfolio</li>
        </ul>
      </div>

      <hr style={{ borderColor: '#808080', opacity: 0.4, margin: '10px 0' }} />

      {/* System Stats */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: '#333', flexWrap: 'wrap', gap: '8px' }}>
        <div><b>Uptime:</b> {Math.floor(performance.now() / 60000)} mins</div>
        <div><b>Local Time:</b> {time}</div>
      </div>

      {/* Retro 88x31 Badges */}
      <div style={{ marginTop: '14px', textAlign: 'center' }}>
        <div style={{ fontSize: '10px', color: '#666', marginBottom: '6px' }}>— NEOCITIES AFFILIATES & BADGES —</div>
        <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '88px',
              height: '31px',
              background: '#e06b24',
              color: '#ffffff',
              fontSize: '10px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #fff',
              boxShadow: '1px 1px 0px #000'
            }}
          >
            NEOCITIES
          </div>
          <div
            style={{
              width: '88px',
              height: '31px',
              background: '#000080',
              color: '#ffffff',
              fontSize: '9px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #fff',
              boxShadow: '1px 1px 0px #000'
            }}
          >
            <span>NETSCAPE</span>
            <span style={{ fontSize: '8px', color: '#ffcc00' }}>NOW 4.0</span>
          </div>
          <div
            style={{
              width: '88px',
              height: '31px',
              background: '#2b8a3e',
              color: '#ffffff',
              fontSize: '9px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #fff',
              boxShadow: '1px 1px 0px #000'
            }}
          >
            <span>MADE WITH</span>
            <span style={{ fontSize: '8px' }}>NOTEPAD</span>
          </div>
          <div
            style={{
              width: '88px',
              height: '31px',
              background: '#000000',
              color: '#00ff66',
              fontSize: '9px',
              fontFamily: 'monospace',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #00ff66',
              boxShadow: '1px 1px 0px #000'
            }}
          >
            CYBERPUNK
          </div>
        </div>
      </div>

      <div style={{ marginTop: '12px', textAlign: 'center', fontSize: '11px', color: '#666', fontStyle: 'italic' }}>
        "{randomQuote}"<span className="blinking-cursor"></span>
      </div>
    </div>
  );
};

export default Home;
