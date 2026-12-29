import React, { useState, useEffect } from 'react';
import { useOS } from '../os/useOS';

const Notepad: React.FC<{ args?: string[], pid: number }> = ({ args, pid }) => {
  const os = useOS();
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('Saves in your browser (localStorage) only.');
  const [filePath, setFilePath] = useState<string>('C:\\Users\\Niranjan\\Documents\\Untitled.txt');

  useEffect(() => {
    if (args && args.length > 0) {
      const path = args[0];
      setFilePath(path);
      try {
        const fileContent = os.fs.readFile(path);
        setContent(fileContent || '');
      } catch (err: any) {
        if (!err.message.includes('not found')) {
          setError(err.message || 'Could not read file');
        }
      }
    }
  }, [args, os, pid]);

  const handleSave = () => {
    const success = os.fs.saveFile(filePath, content);
    if (!success) {
      setError('Failed to save file locally.');
    } else {
      setError(null);
      setStatusMessage(`Saved to browser storage (${new Date().toLocaleTimeString()}).`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#fff', border: '1px solid #000' }}>
      <div style={{ display: 'flex', backgroundColor: '#c0c0c0', padding: '2px 4px', borderBottom: '1px solid #808080', userSelect: 'none', alignItems: 'center' }}>
        <button
          type="button"
          className="win98-button"
          style={{ marginRight: '10px', padding: '1px 8px', fontSize: '12px' }}
          onClick={handleSave}
        >
          <u>F</u>ile (Save)
        </button>
        <div style={{ marginRight: '10px', cursor: 'default', fontSize: '12px' }}>Edit</div>
        <div style={{ marginRight: '10px', cursor: 'default', fontSize: '12px' }}>Search</div>
        <div style={{ cursor: 'default', fontSize: '12px' }}>Help</div>
      </div>

      {error ? (
        <div style={{ padding: '10px', color: 'red' }}>{error}</div>
      ) : (
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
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

      <div
        style={{
          backgroundColor: '#dfdfdf',
          borderTop: '1px solid #808080',
          padding: '2px 6px',
          fontSize: '11px',
          color: '#333',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '8px'
        }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{filePath}</span>
        <span style={{ whiteSpace: 'nowrap' }}>{statusMessage}</span>
      </div>
    </div>
  );
};

export default Notepad;
