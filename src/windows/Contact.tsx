import React from 'react';

const Contact: React.FC = () => {
  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ textAlign: 'center', color: '#000080' }}>CONTACT.EXE</h2>
      <br />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div><b>Email:</b> <a href="mailto:void@example.com">void@example.com</a></div>
        <div><b>GitHub:</b> <a href="https://github.com/AllRock666" target="_blank" rel="noreferrer">github.com/AllRock666</a></div>
        <div><b>LinkedIn:</b> <a href="https://www.linkedin.com/in/niranjanambi" target="_blank" rel="noreferrer">linkedin.com/in/niranjanambi</a></div>
        <div><b>Discord:</b> guest_user_99#1337</div>
        <br />
        <div>
          <b>PGP Key:</b>
          <pre style={{ fontSize: '0.6rem', color: '#808080', marginTop: '5px' }}>
{`-----BEGIN PGP PUBLIC KEY BLOCK-----
mQINB... (fake key) ...8x9
-----END PGP PUBLIC KEY BLOCK-----`}
          </pre>
        </div>
        <br />
        <button className="win98-button" onClick={() => alert('Downloading RESUME.TXT...')} style={{ alignSelf: 'center' }}>[ Download Resume ]</button>
        <br />
        <p style={{ textAlign: 'center', color: '#000080' }}><b>Status:</b> Available for hire</p>
      </div>
    </div>
  );
};

export default Contact;
