import React from 'react';
import { skillsData } from '../data/skillsData';

const Skills: React.FC = () => {
  return (
    <div style={{ padding: '14px', fontFamily: 'var(--font-sans)', color: '#000' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '14px', color: '#000080', borderBottom: '2px solid #808080', paddingBottom: '6px' }}>
        SKILLS.SYS
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {skillsData.map((section) => (
          <div key={section.group} className="win98-sunken" style={{ padding: '10px', backgroundColor: '#ffffff' }}>
            <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#000080', marginBottom: '8px' }}>
              {section.group}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {section.items.map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: '12px',
                    padding: '2px 8px',
                    backgroundColor: '#e9ecef',
                    color: '#000080',
                    border: '1px solid #adb5bd'
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
