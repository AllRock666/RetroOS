import React, { useState } from 'react';

const DecryptDemo: React.FC<{ openWindow?: (id: string) => void }> = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [isProcessing, setIsProcessing] = useState(false);

  const processText = () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);
    setOutputText('');
    
    // Simulate complex processing
    let currentText = '';
    let targetText = '';
    try {
      targetText = mode === 'encrypt' 
        ? btoa(inputText).split('').map(c => String.fromCharCode(c.charCodeAt(0) + 1)).join('') // Simple rot+base64
        : atob(inputText.split('').map(c => String.fromCharCode(c.charCodeAt(0) - 1)).join('')); // decode
    } catch (e) {
      targetText = 'ERROR: INVALID ENCRYPTED PAYLOAD DETECTED.';
    }

    let i = 0;
    const interval = setInterval(() => {
      if (i < targetText.length) {
        currentText += targetText[i];
        setOutputText(currentText + (Math.random() > 0.5 ? '█' : ''));
        i++;
      } else {
        setOutputText(targetText);
        setIsProcessing(false);
        clearInterval(interval);
      }
    }, 20);
  };

  return (
    <div style={{ padding: '15px', fontFamily: 'var(--font-sans)', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#000', borderBottom: '2px solid #808080', paddingBottom: '10px', fontWeight: 'bold' }}>
        DeCrypt - Secure Transmission
      </h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button 
          className="win98-button" 
          style={{ flex: 1, backgroundColor: mode === 'encrypt' ? '#000080' : '#c0c0c0', color: mode === 'encrypt' ? '#fff' : '#000' }}
          onClick={() => setMode('encrypt')}
        >
          [ ENCRYPT ]
        </button>
        <button 
          className="win98-button" 
          style={{ flex: 1, backgroundColor: mode === 'decrypt' ? '#000080' : '#c0c0c0', color: mode === 'decrypt' ? '#fff' : '#000' }}
          onClick={() => setMode('decrypt')}
        >
          [ DECRYPT ]
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <div style={{ color: '#000', fontWeight: 'bold', fontSize: '13px' }}>Input Data:</div>
        <textarea 
          className="win98-sunken"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          style={{
            flex: 1,
            padding: '5px',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            resize: 'none',
            outline: 'none'
          }}
          placeholder="Enter text..."
        />
      </div>

      <div style={{ textAlign: 'center', margin: '15px 0' }}>
        <button 
          className="win98-button" 
          onClick={processText}
          disabled={isProcessing || !inputText}
          style={{ padding: '5px 20px', fontWeight: 'bold' }}
        >
          {isProcessing ? 'Processing...' : `Execute ${mode === 'encrypt' ? 'Encryption' : 'Decryption'}`}
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <div style={{ color: '#000', fontWeight: 'bold', fontSize: '13px' }}>Output Data:</div>
        <textarea 
          className="win98-sunken"
          value={outputText}
          readOnly
          style={{
            flex: 1,
            padding: '5px',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            resize: 'none',
            outline: 'none'
          }}
        />
      </div>
    </div>
  );
};

export default DecryptDemo;
