import React from 'react';
import { useResumeAvailable, RESUME_PDF_PATH } from '../utils/useResumeAvailable';

const Contact: React.FC = () => {
  const resumeAvailable = useResumeAvailable();

  return (
    <div style={{ padding: '12px', fontFamily: 'var(--font-sans)', color: '#000' }}>
      <h2 style={{ textAlign: 'center', color: '#000080', marginBottom: '12px' }}>CONTACT.EXE</h2>

      <div className="win98-sunken" style={{ padding: '12px', backgroundColor: '#fff', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div>
          <b>Email:</b>{' '}
          <a href="mailto:niranjan.kitcoek@gmail.com">
            niranjan.kitcoek@gmail.com
          </a>
        </div>
        <div>
          <b>GitHub:</b>{' '}
          <a href="https://github.com/AllRock666" target="_blank" rel="noreferrer">
            github.com/AllRock666
          </a>
        </div>
        <div>
          <b>LinkedIn:</b>{' '}
          <a href="https://www.linkedin.com/in/niranjanambi" target="_blank" rel="noreferrer">
            linkedin.com/in/niranjanambi
          </a>
        </div>
        <div>
          <b>Location:</b> Kolhapur, India
        </div>
      </div>

      {resumeAvailable && (
        <div style={{ marginTop: '14px', textAlign: 'center' }}>
          <a
            href={RESUME_PDF_PATH}
            download="Niranjan_Ambi_Resume.pdf"
            className="win98-button"
            style={{
              display: 'inline-block',
              padding: '6px 14px',
              textDecoration: 'none',
              color: '#000',
              fontWeight: 'bold'
            }}
          >
            [ Download Resume PDF ]
          </a>
        </div>
      )}

      <p style={{ textAlign: 'center', color: '#000080', marginTop: '14px', marginBottom: 0 }}>
        <b>Status:</b> Available for opportunities
      </p>
    </div>
  );
};

export default Contact;
