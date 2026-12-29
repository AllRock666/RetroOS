import React, { useEffect, useState } from 'react';
import { useOS } from '../os/useOS';

const Rants: React.FC = () => {
  const os = useOS();
  const [rants, setRants] = useState<{ date: string; title: string; content: string }[]>([]);

  useEffect(() => {
    try {
      const files = os.fs.readDir('C:\\Users\\Niranjan\\Rants');
      const loadedRants = files
        .filter(f => f.type === 'file' && f.metadata.extension === 'txt')
        .map(f => {
          const content = os.fs.readFile(f.metadata.path);
          const dateStr = new Date(f.metadata.created).toISOString().split('T')[0];
          return {
            date: dateStr,
            title: f.metadata.name.replace('.txt', ''),
            content: content || ''
          };
        })
        .sort((a, b) => b.date.localeCompare(a.date)); // Sort newest first
      
      setRants(loadedRants);
    } catch (e) {
      console.error('Could not load rants', e);
    }
  }, [os]);

  return (
    <div style={{ padding: '15px', fontFamily: 'var(--font-sans)', height: '100%', overflowY: 'auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#000', borderBottom: '2px solid #808080', paddingBottom: '10px' }}>
        RANTS_AND_RAMBLINGS
      </h2>
      
      <p style={{ textAlign: 'center', marginBottom: '30px', fontStyle: 'italic' }}>
        WARNING: The opinions expressed below are unfiltered thoughts, philosophical musings, and random brain dumps. 
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {rants.length === 0 && <p style={{ textAlign: 'center' }}>No rants found.</p>}
        {rants.map((rant, i) => (
          <div key={i} className="win98-sunken" style={{
            padding: '15px',
            position: 'relative',
            backgroundColor: '#ffffff'
          }}>
            <div style={{
              position: 'absolute',
              top: '-10px',
              left: '10px',
              backgroundColor: '#c0c0c0',
              padding: '0 5px',
              color: '#000',
              fontWeight: 'bold',
              fontSize: '12px',
              border: '1px solid #808080'
            }}>
              [{rant.date}]
            </div>
            <h3 style={{ margin: '10px 0', color: '#000' }}>{rant.title}</h3>
            <p style={{ lineHeight: '1.4', color: '#000', whiteSpace: 'pre-wrap' }}>
              {rant.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rants;
