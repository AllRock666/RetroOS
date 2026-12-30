import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';
import { skillsData } from '../data/skillsData';
import { useResumeAvailable, RESUME_PDF_PATH } from '../utils/useResumeAvailable';

interface QuickViewProps {
  openWindow?: (id: string) => void;
}

const CATEGORIES = ['All', 'Security & Systems', 'AI & ML', 'Game Dev', 'Web & Mobile'] as const;

const QuickView: React.FC<QuickViewProps> = ({ openWindow }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const resumeAvailable = useResumeAvailable();

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <div
      style={{
        fontFamily: 'var(--font-sans)',
        color: '#000',
        backgroundColor: '#c0c0c0',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '4px'
      }}
    >
      {/* Header Banner */}
      <div
        className="win98-sunken"
        style={{
          backgroundColor: '#ffffff',
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h2 style={{ margin: 0, color: '#000080', fontSize: '18px' }}>Niranjan Ambi — Quick View</h2>
            <div style={{ fontSize: '12px', color: '#333', marginTop: '2px' }}>
              B.Tech CSE (Data Science), KIT College of Engineering, Kolhapur (2023–present | CGPA 8.76/10)
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {resumeAvailable && (
              <a
                href={RESUME_PDF_PATH}
                download="Niranjan_Ambi_Resume.pdf"
                className="win98-button"
                style={{
                  textDecoration: 'none',
                  color: '#000',
                  fontWeight: 'bold',
                  fontSize: '12px',
                  padding: '4px 10px'
                }}
              >
                📄 Download Resume
              </a>
            )}
            {openWindow && (
              <button
                className="win98-button"
                style={{ fontSize: '12px', padding: '4px 10px' }}
                onClick={() => openWindow('PROJECTS.EXE')}
              >
                Open Full Projects Explorer
              </button>
            )}
          </div>
        </div>

        {/* Quick Section Jump Links */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
          <a href="#qv-projects" className="win98-button" style={{ textDecoration: 'none', color: '#000', fontSize: '11px', padding: '2px 8px' }}>
            Projects ({projectsData.length})
          </a>
          <a href="#qv-skills" className="win98-button" style={{ textDecoration: 'none', color: '#000', fontSize: '11px', padding: '2px 8px' }}>
            Skills
          </a>
          <a href="#qv-contact" className="win98-button" style={{ textDecoration: 'none', color: '#000', fontSize: '11px', padding: '2px 8px' }}>
            Contact{resumeAvailable ? ' & Resume' : ''}
          </a>
        </div>
      </div>

      {/* Projects Section */}
      <section id="qv-projects" className="win98-sunken" style={{ backgroundColor: '#ffffff', padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px', borderBottom: '2px solid #000080', paddingBottom: '6px' }}>
          <h3 style={{ margin: 0, color: '#000080', fontSize: '15px' }}>
            Projects ({filteredProjects.length})
          </h3>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  className="win98-button"
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    fontSize: '11px',
                    padding: '2px 6px',
                    backgroundColor: selected ? '#000080' : '#c0c0c0',
                    color: selected ? '#ffffff' : '#000000',
                    fontWeight: selected ? 'bold' : 'normal'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              style={{
                border: '1px solid #808080',
                backgroundColor: '#f8f8f8',
                padding: '10px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '6px' }}>
                <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#000080' }}>
                  {proj.featured ? '★ ' : ''}
                  {proj.name}
                </div>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', alignItems: 'center' }}>
                  {proj.featured && (
                    <span style={{ fontSize: '10px', padding: '1px 5px', fontWeight: 'bold', backgroundColor: '#e7f5ff', color: '#000080', border: '1px solid #000080' }}>
                      Main Research
                    </span>
                  )}
                  <span style={{ fontSize: '10px', padding: '1px 5px', backgroundColor: '#dfdfdf', border: '1px solid #808080' }}>
                    {proj.category}
                  </span>
                  <span
                    style={{
                      fontSize: '10px',
                      padding: '1px 5px',
                      fontWeight: 'bold',
                      backgroundColor: proj.status === 'COMPLETE' ? '#2b8a3e' : '#d9480f',
                      color: '#fff'
                    }}
                  >
                    {proj.status}
                  </span>
                </div>
              </div>

              {proj.publication && (
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#5f3dc4' }}>
                  📄 {proj.publication}
                </div>
              )}

              {proj.note && (
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#862e9c' }}>
                  🔒 {proj.note}
                </div>
              )}

              <p style={{ margin: 0, fontSize: '12px', lineHeight: '1.45', color: '#111' }}>
                {proj.desc}
              </p>

              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '11px', color: '#222', lineHeight: '1.4' }}>
                {proj.highlights.slice(0, 2).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginTop: '2px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {proj.tech.split(',').map((t, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '10px',
                        padding: '1px 5px',
                        backgroundColor: '#e9ecef',
                        border: '1px solid #ced4da',
                        color: '#000080'
                      }}
                    >
                      {t.trim()}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {proj.detailUrl && (
                    <a
                      href={proj.detailUrl}
                      className="win98-button"
                      style={{ fontSize: '11px', padding: '2px 8px', textDecoration: 'none', color: '#000080', fontWeight: 'bold' }}
                    >
                      Case Study →
                    </a>
                  )}
                  {proj.repo && (
                    <a
                      href={proj.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="win98-button"
                      style={{ fontSize: '11px', padding: '2px 8px', textDecoration: 'none', color: '#000' }}
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="qv-skills" className="win98-sunken" style={{ backgroundColor: '#ffffff', padding: '12px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#000080', fontSize: '15px', borderBottom: '2px solid #000080', paddingBottom: '4px' }}>
          Skills
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {skillsData.map((section) => (
            <div key={section.group} style={{ border: '1px solid #c0c0c0', padding: '8px', backgroundColor: '#f8f8f8' }}>
              <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#000080', marginBottom: '6px' }}>
                {section.group}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {section.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: '11px',
                      padding: '2px 7px',
                      backgroundColor: '#e9ecef',
                      border: '1px solid #ced4da',
                      color: '#000080'
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Resume Section */}
      <section id="qv-contact" className="win98-sunken" style={{ backgroundColor: '#ffffff', padding: '12px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#000080', fontSize: '15px', borderBottom: '2px solid #000080', paddingBottom: '4px' }}>
          Contact{resumeAvailable ? ' & Resume' : ''}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
          <div>
            <b>Location:</b> Kolhapur, India
          </div>
          <div>
            <b>Email:</b>{' '}
            <a href="mailto:niranjan.kitcoek@gmail.com">
              niranjan.kitcoek@gmail.com
            </a>
          </div>
          <div>
            <b>GitHub:</b>{' '}
            <a href="https://github.com/AllRock666" target="_blank" rel="noreferrer">
              https://github.com/AllRock666
            </a>
          </div>
          <div>
            <b>LinkedIn:</b>{' '}
            <a href="https://www.linkedin.com/in/niranjanambi" target="_blank" rel="noreferrer">
              https://www.linkedin.com/in/niranjanambi
            </a>
          </div>
          {resumeAvailable && (
            <div style={{ marginTop: '6px' }}>
              <a
                href={RESUME_PDF_PATH}
                download="Niranjan_Ambi_Resume.pdf"
                className="win98-button"
                style={{ display: 'inline-block', padding: '4px 12px', textDecoration: 'none', color: '#000', fontWeight: 'bold' }}
              >
                📄 Download Resume PDF
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default QuickView;
