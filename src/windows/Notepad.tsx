import React, { useState, useEffect } from 'react';
import { useOS } from '../os/useOS';

const Notepad: React.FC<{ args?: string[], pid: number }> = ({ args, pid }) => {
  const os = useOS();
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (args && args.length > 0) {
      const path = args[0];
      try {
        const fileContent = os.fs.readFile(path);
        setContent(fileContent || '');
      } catch (err: any) {
        setError(err.message || 'Could not read file');
      }
    }
  }, [args, os, pid]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#fff', border: '1px solid #000' }}>
      <div style={{ display: 'flex', backgroundColor: '#c0c0c0', padding: '2px 4px', borderBottom: '1px solid #808080', userSelect: 'none' }}>
        <div style={{ marginRight: '10px', cursor: 'default' }}>File</div>
        <div style={{ marginRight: '10px', cursor: 'default' }}>Edit</div>
        <div style={{ marginRight: '10px', cursor: 'default' }}>Search</div>
        <div style={{ cursor: 'default' }}>Help</div>
      </div>
      {error ? (
        <div style={{ padding: '10px', color: 'red' }}>{error}</div>
      ) : (
        <textarea 
          value={content}
          readOnly
          style={{
            flexGrow: 1,
            border: 'none',
            outline: 'none',
            resize: 'none',
            padding: '4px',
            fontFamily: 'monospace',
            fontSize: '14px',
            width: '100%',
            height: '100%',
            backgroundColor: '#fff',
            color: '#000',
            boxSizing: 'border-box'
          }}
        />
      )}
    </div>
  );
};

export default Notepad;
