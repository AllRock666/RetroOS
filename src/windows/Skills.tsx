import React from 'react';

const skills = [
  { name: 'Rust', level: 4 },
  { name: 'Python', level: 8 },
  { name: 'C++', level: 7 },
  { name: 'Cybersecurity', level: 5 },
  { name: 'Web Development', level: 6 },
  { name: 'Operating Systems', level: 7 },
  { name: 'Reverse Engineering', level: 4 },
  { name: 'Git', level: 8 },
];

const Skills: React.FC = () => {
  const renderMeter = (level: number, max = 10) => {
    const filled = '■'.repeat(level);
    const empty = '□'.repeat(max - level);
    return (
      <span style={{ fontFamily: 'var(--font-mono)', letterSpacing: '2px' }}>
        <span style={{ color: '#000080' }}>{filled}</span>
        <span style={{ color: '#808080' }}>{empty}</span>
      </span>
    );
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', textDecoration: 'underline' }}>SKILLS_METER.EXE</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {skills.map((s, i) => (
          <div key={i}>
            <div style={{ marginBottom: '5px', fontWeight: 'bold' }}>{s.name}</div>
            <div>{renderMeter(s.level)}</div>
          </div>
        ))}
      </div>
      
      <br />
      <hr style={{ borderColor: '#808080', opacity: 0.3 }} />
      <br />
      <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#808080' }}>
        * Skill levels are arbitrary numbers meant to appease algorithms.
      </p>
    </div>
  );
};

export default Skills;
