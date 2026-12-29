import React from 'react';

const Links: React.FC = () => {
  const links = [
    { label: 'Email', url: 'mailto:niranjan.kitcoek@gmail.com', icon: '✉️', sub: 'niranjan.kitcoek@gmail.com' },
    { label: 'GitHub', url: 'https://github.com/AllRock666', icon: '🐙', sub: '@AllRock666' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/niranjanambi', icon: '💼', sub: 'niranjanambi' },
    { label: 'LeetCode', url: 'https://leetcode.com', icon: '💻', sub: 'Problem Solving' },
    { label: 'Codeforces', url: 'https://codeforces.com', icon: '🏆', sub: 'Competitive Coding' },
  ];

  return (
    <div style={{ padding: '12px', fontFamily: 'var(--font-sans)', color: '#000', overflowY: 'auto', height: '100%' }}>
      <h2 style={{ textAlign: 'center', color: '#000080', fontSize: '18px', marginBottom: '4px' }}>
        HYPERLINKS & WEBRINGS
      </h2>
      <p style={{ textAlign: 'center', fontSize: '11px', color: '#666', marginBottom: '14px' }}>
        External gateways, profiles, and retro webring affiliates.
      </p>

      {/* Grid of Link Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginBottom: '16px' }}>
        {links.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              gridColumn: link.url.startsWith('mailto:') ? '1 / -1' : undefined
            }}
          >
            <div
              className="win98-button"
              style={{
                padding: '8px 10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
            >
              <span style={{ fontSize: '18px' }}>{link.icon}</span>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#000080' }}>{link.label}</div>
                <div style={{ fontSize: '10px', color: '#666' }}>{link.sub}</div>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Retro Webrings Section */}
      <div className="win98-sunken" style={{ padding: '10px', backgroundColor: '#f0f0f0', marginBottom: '14px' }}>
        <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#000080', textAlign: 'center', marginBottom: '6px' }}>
          🕸️ The Old Web Webring
        </div>
        <p style={{ fontSize: '11px', textAlign: 'center', margin: '0 0 8px 0', color: '#555' }}>
          Member of the IndieWeb, RetroOS Network & Neocities Guild.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
          <button className="win98-button" style={{ fontSize: '10px', padding: '2px 8px' }} onClick={() => alert('Navigating to Previous Webring Node...')}>
            &lt;&lt; Prev
          </button>
          <button className="win98-button" style={{ fontSize: '10px', padding: '2px 8px' }} onClick={() => alert('Displaying Random Webring Member...')}>
            🎲 Random
          </button>
          <button className="win98-button" style={{ fontSize: '10px', padding: '2px 8px' }} onClick={() => alert('Navigating to Next Webring Node...')}>
            Next &gt;&gt;
          </button>
        </div>
      </div>

      {/* 88x31 Badges Showcase */}
      <h3 style={{ fontSize: '12px', textAlign: 'center', margin: '0 0 8px 0', color: '#333' }}>
        88x31 Button Showcase
      </h3>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ width: '88px', height: '31px', background: '#e06b24', color: '#fff', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #fff', boxShadow: '1px 1px 0px #000' }}>
          NEOCITIES
        </div>
        <div style={{ width: '88px', height: '31px', background: '#000080', color: '#fff', fontSize: '9px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #fff', boxShadow: '1px 1px 0px #000' }}>
          <span>NETSCAPE</span>
          <span style={{ fontSize: '8px', color: '#ffcc00' }}>NOW 4.0</span>
        </div>
        <div style={{ width: '88px', height: '31px', background: '#2b8a3e', color: '#fff', fontSize: '9px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #fff', boxShadow: '1px 1px 0px #000' }}>
          <span>MADE WITH</span>
          <span style={{ fontSize: '8px' }}>NOTEPAD</span>
        </div>
        <div style={{ width: '88px', height: '31px', background: '#1971c2', color: '#fff', fontSize: '9px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #fff', boxShadow: '1px 1px 0px #000' }}>
          <span>W3C VALID</span>
          <span style={{ fontSize: '8px' }}>HTML 4.01</span>
        </div>
        <div style={{ width: '88px', height: '31px', background: '#000', color: '#ffe066', fontSize: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #ffe066', boxShadow: '1px 1px 0px #000' }}>
          🐧 LINUX INSIDE
        </div>
        <div style={{ width: '88px', height: '31px', background: '#6741d9', color: '#fff', fontSize: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #fff', boxShadow: '1px 1px 0px #000' }}>
          NO COOKIES
        </div>
      </div>
    </div>
  );
};

export default Links;
