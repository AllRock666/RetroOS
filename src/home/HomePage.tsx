import React, { useState } from 'react';
import { projectsData, type ProjectItem } from '../data/projectsData';
import { skillsData } from '../data/skillsData';
import { useResumeAvailable, RESUME_PDF_PATH } from '../utils/useResumeAvailable';
import { ScreenshotLightbox } from '../components/ScreenshotLightbox/ScreenshotLightbox';
import { useScreenshotLightbox } from '../components/ScreenshotLightbox/useScreenshotLightbox';

const FEATURED_IDS = new Set([
  'associative-memory-qa',
  'veripoc',
  'floorviz',
  'caneccs-mlops',
  'decrypt',
  'scholia'
]);

const CATEGORIES = ['All', 'Security & Systems', 'AI & ML', 'Game Dev', 'Web & Mobile'] as const;

const HomePage: React.FC = () => {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const resumeAvailable = useResumeAvailable();
  const { activeImage, openLightbox, closeLightbox } = useScreenshotLightbox();

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleProjects: ProjectItem[] = showAllProjects
    ? projectsData.filter((p) => selectedCategory === 'All' || p.category === selectedCategory)
    : projectsData.filter((p) => FEATURED_IDS.has(p.id));

  return (
    <div className="neo-shell">
      <a href="#main-content" className="neo-skip-link">
        Skip to main content
      </a>

      {/* Top Neocities Marquee Banner */}
      <div className="neo-marquee-wrap" aria-label="Site announcement">
        <div className="neo-marquee-track">
          ★ WELCOME TO NIRANJAN AMBI&apos;S NEOCITIES HOMEPAGE ★ {projectsData.length} PROJECTS INDEXED ★ SYSTEMS • SECURITY • AI ★ TRY THE FULL WIN98 DESKTOP AT /os/ ★
        </div>
      </div>

      {/* Header Box */}
      <header className="neo-box">
        <div className="neo-titlebar">
          <span>NIRANJAN_AMBI.HTM — Netscape Navigator 4.0</span>
          <span>[Kolhapur, India]</span>
        </div>
        <div className="neo-header-inner">
          <div>
            <h1 style={{ margin: 0, fontSize: '24px', color: '#000080' }}>
              Niranjan Ambi
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#222' }}>
              Data Science student building AI, security and systems projects
            </p>
          </div>
          <div className="neo-header-actions">
            {resumeAvailable && (
              <a
                href={RESUME_PDF_PATH}
                download="Niranjan_Ambi_Resume.pdf"
                className="neo-btn"
              >
                📄 Resume PDF
              </a>
            )}
            <a href="/os/" className="neo-btn neo-btn-primary">
              🖥️ Enter RetroOS →
            </a>
          </div>
        </div>
      </header>

      {/* Two-Column Sidebar + Main Layout */}
      <div className="neo-layout">
        {/* Sidebar */}
        <aside aria-label="Sidebar navigation and status">
          <div className="neo-box">
            <div className="neo-titlebar">
              <span>NAVIGATOR</span>
            </div>
            <div style={{ padding: '8px' }}>
              <nav className="neo-sidebar-nav" aria-label="Page sections">
                <a href="#intro" className="neo-nav-link">▶ Intro &amp; Background</a>
                <a href="#projects" className="neo-nav-link">▶ Projects ({projectsData.length})</a>
                <a href="#skills" className="neo-nav-link">▶ Skills</a>
                {resumeAvailable && (
                  <a href="#resume" className="neo-nav-link">▶ Resume PDF</a>
                )}
                <a href="#contact" className="neo-nav-link">▶ Contact &amp; Links</a>
                <a href="/os/" className="neo-nav-link" style={{ background: '#000080', color: '#ffff00' }}>
                  ⚡ Enter RetroOS (/os/)
                </a>
              </nav>
            </div>
          </div>

          <div className="neo-box">
            <div className="neo-titlebar">
              <span>STATUS.CFG</span>
            </div>
            <div style={{ padding: '8px', fontSize: '12px' }}>
              <div className="neo-sunken" style={{ padding: '8px', lineHeight: 1.5 }}>
                <div><b>Location:</b> Kolhapur, India</div>
                <div><b>Degree:</b> B.Tech CSE (DS)</div>
                <div><b>Batch:</b> 2023–present</div>
                <div><b>CGPA:</b> 8.76 / 10</div>
                <div><b>GitHub:</b> @AllRock666</div>
              </div>
            </div>
          </div>

          <div className="neo-box">
            <div className="neo-titlebar">
              <span>88x31 BADGES</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-badges">
                <div className="neo-badge" style={{ background: '#e06b24', color: '#fff' }}>NEOCITIES</div>
                <div className="neo-badge" style={{ background: '#000080', color: '#fff' }}>
                  <span>NETSCAPE</span>
                  <span style={{ color: '#ffcc00', fontSize: '8px' }}>NOW 4.0</span>
                </div>
                <div className="neo-badge" style={{ background: '#2b8a3e', color: '#fff' }}>
                  <span>MADE WITH</span>
                  <span style={{ fontSize: '8px' }}>NOTEPAD</span>
                </div>
                <div className="neo-badge" style={{ background: '#000', color: '#ffe066', borderColor: '#ffe066' }}>
                  LINUX INSIDE
                </div>
                <div className="neo-badge" style={{ background: '#6741d9', color: '#fff' }}>
                  NO COOKIES
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main id="main-content">
          {/* Intro Section */}
          <section id="intro" className="neo-box">
            <div className="neo-titlebar">
              <span>ABOUT_ME.TXT</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-sunken" style={{ fontSize: '13px', lineHeight: 1.55 }}>
                <p style={{ marginTop: 0 }}>
                  I like knowing what happens underneath the software I build. I&apos;m a Data Science engineering student in Kolhapur, drawn to the layers close to the operating system: security, reverse engineering, distributed systems and low-level programming, along with the AI systems built on top of them.
                </p>
                <ul style={{ margin: '8px 0 0 0', paddingLeft: '18px' }}>
                  <li><b>Education:</b> B.Tech CSE (Data Science), KIT College of Engineering, Kolhapur (2023–present, CGPA 8.76/10)</li>
                  <li><b>Roles:</b> Training &amp; Placement Coordinator • Team Mavericks core member</li>
                  <li><b>Programs:</b> Google DeepMind AI Research Foundations Track • AWS Academy Graduate, Cloud Architecting</li>
                  <li><b>Publication:</b> DeCrypt — Published in IJSREM, April 2025</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Featured / All Projects Section */}
          <section id="projects" className="neo-box">
            <div className="neo-titlebar">
              <span>PROJECTS.DIR ({visibleProjects.length} shown of {projectsData.length})</span>
              <button
                type="button"
                className="neo-btn"
                style={{ padding: '2px 8px', fontSize: '11px' }}
                onClick={() => setShowAllProjects((v) => !v)}
              >
                {showAllProjects ? 'Show Featured (6)' : `Show All (${projectsData.length})`}
              </button>
            </div>
            <div style={{ padding: '8px' }}>
              {showAllProjects && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        className="neo-btn"
                        aria-pressed={active}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                          fontSize: '11px',
                          padding: '3px 8px',
                          background: active ? '#000080' : '#c0c0c0',
                          color: active ? '#ffffff' : '#000000'
                        }}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="neo-sunken">
                <div className="neo-projects-grid">
                  {visibleProjects.map((proj) => {
                    const isFeatured = Boolean(proj.featured);
                    const isExpanded = Boolean(expandedIds[proj.id]);
                    const hasMore = Boolean(proj.moreDetails && proj.moreDetails.length > 0);
                    const detailsId = `project-details-${proj.id}`;

                    return (
                      <article
                        key={proj.id}
                        className={`neo-project-card${isFeatured ? ' neo-project-card-featured' : ''}`}
                      >
                        <div className="neo-card-header">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                            <h2 style={{ margin: 0, fontSize: isFeatured ? '17px' : '15px', color: '#000080' }}>
                              {isFeatured ? '★ ' : ''}
                              {proj.name}
                            </h2>
                            {isFeatured && (
                              <span className="neo-featured-badge">
                                FEATURED
                              </span>
                            )}
                          </div>
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 'bold',
                              padding: '1px 5px',
                              background: proj.status === 'COMPLETE' ? '#2b8a3e' : '#d9480f',
                              color: '#ffffff'
                            }}
                          >
                            {proj.status}
                          </span>
                        </div>

                        <div style={{ fontSize: '11px', color: '#555' }}>
                          {proj.category} • {proj.language}
                          {proj.year ? ` • ${proj.year}` : ''}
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

                        <div className={isFeatured && proj.screenshot ? 'neo-featured-body' : 'neo-standard-body'}>
                          {proj.screenshot && (
                            <div className="neo-screenshot-frame">
                              <button
                                type="button"
                                className="neo-screenshot-btn"
                                aria-label={`Enlarge ${proj.name} screenshot`}
                                onClick={(e) =>
                                  openLightbox(
                                    {
                                      src: proj.screenshot!,
                                      alt: proj.screenshotAlt || `${proj.name} output screenshot`,
                                      title: proj.name
                                    },
                                    e.currentTarget
                                  )
                                }
                              >
                                <img
                                  src={proj.screenshot}
                                  alt={proj.screenshotAlt || `${proj.name} output screenshot`}
                                  loading="lazy"
                                  decoding="async"
                                  className="neo-screenshot-img"
                                />
                                <span className="neo-screenshot-hint" aria-hidden="true">
                                  🔍 Click to enlarge
                                </span>
                              </button>
                            </div>
                          )}

                          <div className="neo-card-content">
                            <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.45, color: '#111' }}>
                              {proj.desc}
                            </p>

                            {proj.metrics && proj.metrics.length > 0 && (
                              <div className="neo-metrics-row" aria-label={`${proj.name} key metrics`}>
                                {proj.metrics.slice(0, 3).map((m, idx) => (
                                  <div key={idx} className="neo-metric-pill">
                                    <span className="neo-metric-val">{m.value}</span>
                                    <span className="neo-metric-lbl">{m.label}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            <ul className="neo-bullets">
                              {proj.highlights.slice(0, 3).map((h, i) => (
                                <li key={i}>{h}</li>
                              ))}
                            </ul>

                            {hasMore && isExpanded && (
                              <ul id={detailsId} className="neo-bullets neo-bullets-more">
                                {proj.moreDetails!.slice(0, 4).map((d, i) => (
                                  <li key={i}>
                                    <b>{d.label}:</b> {d.text}
                                  </li>
                                ))}
                              </ul>
                            )}

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: 'auto', paddingTop: '4px' }}>
                              {proj.tech.split(',').map((t, i) => (
                                <span key={i} className="neo-tag">{t.trim()}</span>
                              ))}
                            </div>

                            <div className="neo-card-actions">
                              {hasMore && (
                                <button
                                  type="button"
                                  className="neo-btn neo-more-btn"
                                  aria-expanded={isExpanded}
                                  aria-controls={detailsId}
                                  onClick={() => toggleExpanded(proj.id)}
                                >
                                  {isExpanded ? 'Show less ▴' : 'Read more ▾'}
                                </button>
                              )}
                              {proj.detailUrl && (
                                <a
                                  href={proj.detailUrl}
                                  className="neo-btn"
                                  style={{ fontSize: '11px', padding: '3px 8px', background: '#000080', color: '#ffff00' }}
                                >
                                  Read Case Study →
                                </a>
                              )}
                              {proj.repo && (
                                <a
                                  href={proj.repo}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="neo-btn"
                                  style={{ fontSize: '11px', padding: '3px 8px' }}
                                >
                                  GitHub Repository ↗
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="neo-box">
            <div className="neo-titlebar">
              <span>SKILLS.SYS</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-sunken">
                <div className="neo-skills-groups">
                  {skillsData.map((section) => (
                    <div key={section.group} className="neo-skill-group">
                      <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#000080', marginBottom: '6px' }}>
                        {section.group}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {section.items.map((item) => (
                          <span key={item} className="neo-tag" style={{ fontSize: '12px', padding: '2px 8px' }}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Conditional Resume Section */}
          {resumeAvailable && (
            <section id="resume" className="neo-box">
              <div className="neo-titlebar">
                <span>RESUME.PDF</span>
              </div>
              <div style={{ padding: '8px' }}>
                <div className="neo-sunken" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontSize: '13px' }}>Download my resume as a PDF document.</span>
                  <a href={RESUME_PDF_PATH} download="Niranjan_Ambi_Resume.pdf" className="neo-btn">
                    📄 Download Resume PDF
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* Contact Section */}
          <section id="contact" className="neo-box">
            <div className="neo-titlebar">
              <span>CONTACT.EXE</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-sunken" style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                <div><b>Location:</b> Kolhapur, India</div>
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
                <div style={{ marginTop: '6px' }}>
                  <a href="/os/" className="neo-btn neo-btn-primary" style={{ padding: '7px 14px', fontSize: '13px' }}>
                    🖥️ Enter RetroOS Desktop →
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <ScreenshotLightbox image={activeImage} onClose={closeLightbox} />
    </div>
  );
};

export default HomePage;
