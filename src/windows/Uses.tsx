import React from 'react';

const Uses: React.FC = () => {
  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ color: '#000080' }}>/uses</h2>
      <p>My daily drivers.</p>
      <br />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><b>Editor:</b> VS Code</li>
        <li><b>Terminal:</b> PowerShell, Windows Terminal</li>
        <li><b>Languages:</b> Rust, TypeScript, Python, C++, Java</li>
        <li><b>Operating System:</b> Windows, Linux (learning)</li>
        <li><b>Browser:</b> Firefox</li>
        <li><b>Git:</b> GitHub</li>
        <li><b>Music:</b> Usually none while debugging.</li>
        <li><b>Theme:</b> Dark.</li>
        <li><b>Font:</b> JetBrains Mono</li>
      </ul>
    </div>
  );
};

export default Uses;
