import React from 'react';

const About: React.FC = () => {
  return (
    <div style={{ padding: '10px', backgroundColor: '#fff', height: '100%', overflowY: 'auto', fontFamily: 'monospace' }}>
      <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word', color: '#000', fontSize: '13px', lineHeight: '1.5' }}>
{`Niranjan Ambi
Kolhapur, India

Computer Science student who enjoys building software that sits close to the operating system.

My interests lean toward cybersecurity, reverse engineering, operating systems, distributed systems, backend engineering, AI, and low-level programming.

I enjoy understanding how things work beneath the abstraction layer instead of simply using frameworks.

Outside programming you'll probably find me reading philosophy, psychology, history, or light novels, watching anime, taking photos, or redesigning another personal portfolio.

Education:
• B.Tech CSE (Data Science), KIT College of Engineering, Kolhapur
  2023-present | CGPA: 8.76/10

Roles & Involvement:
• Training & Placement Coordinator
• Team Mavericks core member

Programs & Certifications:
• Google DeepMind AI Research Foundations Track
• AWS Academy Graduate, Cloud Architecting

Publications:
• DeCrypt — Published in IJSREM, April 2025

Current Mission:
Build software that lasts longer than trends.

Current Focus:
• Rust
• Cybersecurity
• Kubernetes Security
• AI Systems
• Operating Systems
• Linux`}
      </pre>
    </div>
  );
};

export default About;
