import React from 'react';

const Changelog: React.FC = () => {
  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ textAlign: 'center', color: '#000080' }}>CHANGELOG.TXT</h2>
      <br />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <h3 style={{ color: '#000080' }}>v0.1</h3>
          <p>Started programming.</p>
          <hr style={{ borderTop: '1px dashed #808080', margin: '10px 0' }} />
        </div>
        <div>
          <h3 style={{ color: '#000080' }}>v0.8</h3>
          <p>Built first full-stack projects.</p>
          <hr style={{ borderTop: '1px dashed #808080', margin: '10px 0' }} />
        </div>
        <div>
          <h3 style={{ color: '#000080' }}>v1.3</h3>
          <p>Discovered cybersecurity.</p>
          <hr style={{ borderTop: '1px dashed #808080', margin: '10px 0' }} />
        </div>
        <div>
          <h3 style={{ color: '#000080' }}>v1.7</h3>
          <p>Started learning Rust.</p>
          <hr style={{ borderTop: '1px dashed #808080', margin: '10px 0' }} />
        </div>
        <div>
          <h3 style={{ color: '#000080' }}>v2.0</h3>
          <p>Built RetroOS.<br/>Portfolio became an operating system.</p>
          <hr style={{ borderTop: '1px dashed #808080', margin: '10px 0' }} />
        </div>
        <div>
          <h3 style={{ color: '#000080' }}>vNext</h3>
          <p>???</p>
        </div>
      </div>
    </div>
  );
};

export default Changelog;
