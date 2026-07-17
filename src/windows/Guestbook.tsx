import React, { useState } from 'react';

const Guestbook: React.FC = () => {
  const [messages, setMessages] = useState([
    { name: 'System', date: '2026-07-17', text: 'Welcome.\nLeave your mark.\nBe kind.\nNo spam.\nNo "First!" comments.' }
  ]);

  const [name, setName] = useState('');
  const [text, setText] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;
    setMessages([{ name, date: new Date().toISOString().split('T')[0], text }, ...messages]);
    setName('');
    setText('');
  };

  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ textAlign: 'center', color: '#000080' }}>Sign my Guestbook!</h2>
      <div style={{ border: '1px solid #808080', padding: '10px', marginBottom: '20px' }}>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="Name / Alias"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{ background: '#ffffff', color: '#000', border: '1px solid #808080', padding: '5px', fontFamily: 'inherit' }}
          />
          <textarea
            placeholder="Leave a message..."
            value={text}
            onChange={e => setText(e.target.value)}
            rows={3}
            style={{ background: '#ffffff', color: '#000', border: '1px solid #808080', padding: '5px', fontFamily: 'inherit' }}
          />
          <button type="submit" className="win98-button" style={{ alignSelf: 'flex-start' }}>[ Submit Entry ]</button>
        </form>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ borderBottom: '1px dotted #444', paddingBottom: '10px' }}>
            <div style={{ fontSize: '0.8rem', color: '#000080' }}>
              <b>{m.name}</b> • {m.date}
            </div>
            <div style={{ marginTop: '5px' }}>{m.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Guestbook;
