import React, { useState, useMemo } from 'react';
import { projectsData, type ProjectItem } from '../data/projectsData';

const CATEGORIES = ['All', 'Security & Systems', 'AI & ML', 'Game Dev', 'Web & Mobile'] as const;

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(projectsData[0].id);
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.tech.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.publication && p.publication.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const currentProject: ProjectItem = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === selectedId);
    if (found) return found;
    return filteredProjects[0] || projectsData[0];
  }, [filteredProjects, selectedId]);

  const getCategoryCount = (cat: string) => {
    if (cat === 'All') return projectsData.length;
    return projectsData.filter((p) => p.category === cat).length;
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        fontFamily: 'var(--font-sans)',
        margin: '-10px',
        backgroundColor: '#c0c0c0',
        userSelect: 'none'
      }}
    >
      {/* Top Banner & Filter Bar */}
      <div
        style={{
          padding: '8px 10px',
          backgroundColor: '#dfdfdf',
          borderBottom: '2px groove #ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 'bold', marginRight: '4px' }}>Category:</span>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                className="win98-button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  fontSize: '11px',
                  padding: '2px 8px',
                  fontWeight: isSelected ? 'bold' : 'normal',
                  backgroundColor: isSelected ? '#000080' : '#c0c0c0',
                  color: isSelected ? '#ffffff' : '#000000'
                }}
              >
                {cat} ({getCategoryCount(cat)})
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Find:</span>
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="win98-sunken"
            style={{
              padding: '3px 6px',
              fontSize: '12px',
              fontFamily: 'var(--font-sans)',
              width: '160px',
              outline: 'none'
            }}
          />
          {searchQuery && (
            <button
              className="win98-button"
              style={{ padding: '2px 6px', fontSize: '11px' }}
              onClick={() => setSearchQuery('')}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Main Split View */}
      <div className="projects-split" style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
        {/* Left Sidebar List */}
        <div
          className="win98-sunken projects-sidebar"
          style={{
            backgroundColor: '#ffffff',
            margin: '8px 0 8px 8px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div
            style={{
              padding: '6px 8px',
              backgroundColor: '#000080',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>Project Index</span>
            <span>{filteredProjects.length} items</span>
          </div>

          <ul style={{ listStyleType: 'none', padding: 0, margin: 0, flex: 1, overflowY: 'auto' }}>
            {filteredProjects.map((p) => {
              const isSelected = p.id === currentProject.id;

              return (
                <li
                  key={p.id}
                  className="project-list-item"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(p.id);
                    }
                  }}
                  style={{
                    cursor: 'pointer',
                    padding: '6px 8px',
                    borderBottom: '1px solid #eeeeee',
                    backgroundColor: isSelected ? '#000080' : 'transparent',
                    color: isSelected ? '#ffffff' : '#000000',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}
                  title={p.name}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontWeight: 'bold',
                        fontSize: '12px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '170px'
                      }}
                    >
                      {p.featured ? '★ ' : p.id === 'decrypt' ? '⭐ ' : '📁 '}
                      {p.name}
                    </span>
                    <span
                      style={{
                        fontSize: '9px',
                        padding: '1px 4px',
                        fontWeight: 'bold',
                        borderRadius: '2px',
                        backgroundColor: p.status === 'COMPLETE' ? '#2b8a3e' : '#f59f00',
                        color: '#ffffff'
                      }}
                    >
                      {p.status}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px' }}>
                    <span style={{ color: isSelected ? '#cce0ff' : '#666666' }}>{p.language}</span>
                    {p.year && (
                      <span style={{ color: isSelected ? '#cce0ff' : '#666666' }}>{p.year}</span>
                    )}
                  </div>
                </li>
              );
            })}

            {filteredProjects.length === 0 && (
              <li style={{ padding: '20px 10px', textAlign: 'center', color: '#888888', fontSize: '12px' }}>
                No projects found matching filter.
              </li>
            )}
          </ul>
        </div>

        {/* Right Details Pane */}
        {currentProject && (
          <div
            style={{
              flex: 1,
              padding: '12px 16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            {/* Project Title Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
                borderBottom: '2px solid #808080',
                paddingBottom: '8px'
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', color: '#000000' }}>
                  {currentProject.featured ? '★ ' : currentProject.id === 'decrypt' ? '⭐ ' : ''}
                  {currentProject.name}
                </h2>
                <div style={{ fontSize: '11px', color: '#555555', marginTop: '2px' }}>
                  Category: <b>{currentProject.category}</b>
                  {currentProject.year && (
                    <>
                      {' '}| Year: <b>{currentProject.year}</b>
                    </>
                  )}
                </div>
                {currentProject.featured && (
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: '6px',
                      marginRight: '6px',
                      padding: '2px 8px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      backgroundColor: '#e7f5ff',
                      color: '#000080',
                      border: '1px solid #000080'
                    }}
                  >
                    ★ Main Research
                  </div>
                )}
                {currentProject.publication && (
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: '6px',
                      marginRight: '6px',
                      padding: '2px 8px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      backgroundColor: '#fff3bf',
                      color: '#5f3dc4',
                      border: '1px solid #808080'
                    }}
                  >
                    📄 {currentProject.publication}
                  </div>
                )}
                {currentProject.note && (
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: '6px',
                      padding: '2px 8px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      backgroundColor: '#f3f0ff',
                      color: '#862e9c',
                      border: '1px solid #808080'
                    }}
                  >
                    🔒 {currentProject.note}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 'bold',
                    padding: '2px 8px',
                    backgroundColor: currentProject.status === 'COMPLETE' ? '#2b8a3e' : '#e67700',
                    color: '#ffffff',
                    border: '1px solid #000'
                  }}
                >
                  {currentProject.status === 'COMPLETE' ? '✔ COMPLETED' : '⚡ IN PROGRESS'}
                </span>
              </div>
            </div>

            {/* Quick Metadata Box */}
            <table
              className="win98-sunken"
              style={{
                width: '100%',
                fontSize: '12px',
                borderCollapse: 'collapse',
                backgroundColor: '#ffffff',
                padding: '6px'
              }}
            >
              <tbody>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ width: '110px', padding: '6px 10px', fontWeight: 'bold', color: '#000080' }}>
                    Primary Lang:
                  </td>
                  <td style={{ padding: '6px 10px', color: '#000' }}>{currentProject.language}</td>
                </tr>
                <tr style={{ borderBottom: currentProject.repo || currentProject.publication ? '1px solid #eaeaea' : 'none' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 'bold', color: '#000080' }}>Tech Stack:</td>
                  <td style={{ padding: '6px 10px', color: '#000' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {currentProject.tech.split(',').map((t, idx) => (
                        <span
                          key={idx}
                          style={{
                            backgroundColor: '#e9ecef',
                            color: '#000080',
                            border: '1px solid #ced4da',
                            padding: '1px 6px',
                            fontSize: '11px',
                            borderRadius: '3px'
                          }}
                        >
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
                {currentProject.publication && (
                  <tr style={{ borderBottom: currentProject.repo ? '1px solid #eaeaea' : 'none' }}>
                    <td style={{ padding: '6px 10px', fontWeight: 'bold', color: '#000080' }}>Publication:</td>
                    <td style={{ padding: '6px 10px', color: '#000', fontWeight: 'bold' }}>
                      {currentProject.publication}
                    </td>
                  </tr>
                )}
                {currentProject.repo && (
                  <tr style={{ borderBottom: currentProject.detailUrl ? '1px solid #eaeaea' : 'none' }}>
                    <td style={{ padding: '6px 10px', fontWeight: 'bold', color: '#000080' }}>Repository:</td>
                    <td style={{ padding: '6px 10px' }}>
                      <a
                        href={currentProject.repo}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#0000ee', textDecoration: 'underline', wordBreak: 'break-all' }}
                      >
                        {currentProject.repo}
                      </a>
                    </td>
                  </tr>
                )}
                {currentProject.detailUrl && (
                  <tr>
                    <td style={{ padding: '6px 10px', fontWeight: 'bold', color: '#000080' }}>Case Study:</td>
                    <td style={{ padding: '6px 10px' }}>
                      <a
                        href={currentProject.detailUrl}
                        style={{ color: '#0000ee', textDecoration: 'underline', fontWeight: 'bold' }}
                      >
                        Read Problem, Architecture &amp; Results →
                      </a>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Key Metrics */}
            {currentProject.metrics && currentProject.metrics.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '6px' }}>
                {currentProject.metrics.slice(0, 3).map((m, idx) => (
                  <div
                    key={idx}
                    className="win98-sunken"
                    style={{ padding: '6px 8px', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', gap: '2px' }}
                  >
                    <span style={{ fontFamily: 'monospace', fontSize: '12px', fontWeight: 'bold', color: '#000080' }}>
                      {m.value}
                    </span>
                    <span style={{ fontSize: '10px', color: '#444444' }}>{m.label}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Screenshot */}
            {currentProject.screenshot && (
              <div
                className="win98-sunken"
                style={{ padding: '4px', backgroundColor: '#0d1117' }}
              >
                <img
                  src={currentProject.screenshot}
                  alt={currentProject.screenshotAlt || `${currentProject.name} screenshot`}
                  loading="lazy"
                  decoding="async"
                  style={{ display: 'block', width: '100%', height: 'auto', maxHeight: '260px', objectFit: 'contain' }}
                />
              </div>
            )}

            {/* Description */}
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '4px', color: '#000' }}>
                Project Overview:
              </div>
              <div
                className="win98-sunken"
                style={{
                  padding: '10px 12px',
                  backgroundColor: '#ffffff',
                  lineHeight: '1.5',
                  fontSize: '12px',
                  color: '#111'
                }}
              >
                {currentProject.desc}
              </div>
            </div>

            {/* Key Highlights */}
            {currentProject.highlights && currentProject.highlights.length > 0 && (
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '4px', color: '#000' }}>
                  Key Engineering Highlights:
                </div>
                <div
                  className="win98-sunken"
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#ffffff',
                    fontSize: '12px'
                  }}
                >
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {currentProject.highlights.slice(0, 3).map((h, i) => (
                      <li key={i} style={{ color: '#222' }}>
                        {h}
                      </li>
                    ))}
                  </ul>
                  {currentProject.moreDetails && currentProject.moreDetails.length > 0 && (
                    <div style={{ marginTop: '8px' }}>
                      <button
                        type="button"
                        className="win98-button"
                        aria-expanded={Boolean(expandedDetails[currentProject.id])}
                        aria-controls={`win98-more-${currentProject.id}`}
                        onClick={() =>
                          setExpandedDetails((prev) => ({
                            ...prev,
                            [currentProject.id]: !prev[currentProject.id]
                          }))
                        }
                        style={{ fontSize: '11px', padding: '3px 10px', fontWeight: 'bold' }}
                      >
                        {expandedDetails[currentProject.id] ? 'Show less ▴' : 'Read more ▾'}
                      </button>
                      {expandedDetails[currentProject.id] && (
                        <ul
                          id={`win98-more-${currentProject.id}`}
                          style={{
                            margin: '8px 0 0 0',
                            paddingLeft: '18px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            borderTop: '1px dashed #808080',
                            paddingTop: '8px'
                          }}
                        >
                          {currentProject.moreDetails.slice(0, 4).map((d, idx) => (
                            <li key={idx} style={{ color: '#222' }}>
                              <b>{d.label}:</b> {d.text}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {(currentProject.repo || currentProject.detailUrl) && (
              <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', paddingTop: '8px', flexWrap: 'wrap' }}>
                {currentProject.detailUrl && (
                  <a
                    href={currentProject.detailUrl}
                    className="win98-button"
                    style={{
                      padding: '6px 14px',
                      fontWeight: 'bold',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      textDecoration: 'none',
                      color: '#000080'
                    }}
                  >
                    📄 Read Case Study
                  </a>
                )}

                {currentProject.repo && (
                  <>
                    <button
                      className="win98-button"
                      style={{
                        padding: '6px 16px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                      onClick={() => window.open(currentProject.repo, '_blank')}
                    >
                      <span>🐙</span> Open GitHub Repository
                    </button>

                    <button
                      className="win98-button"
                      style={{ padding: '6px 12px' }}
                      onClick={() => {
                        navigator.clipboard.writeText(`git clone ${currentProject.repo}.git`);
                        alert(`Copied to clipboard:\ngit clone ${currentProject.repo}.git`);
                      }}
                      title="Copy git clone command"
                    >
                      📋 Copy Git Clone
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Status Bar */}
      <div
        style={{
          padding: '3px 8px',
          backgroundColor: '#dfdfdf',
          borderTop: '2px groove #ffffff',
          fontSize: '11px',
          display: 'flex',
          justifyContent: 'space-between',
          color: '#333333'
        }}
      >
        <span>
          Showing <b>{filteredProjects.length}</b> of <b>{projectsData.length}</b> projects
        </span>
        <span>
          Active: <b>{currentProject?.name}</b> ({currentProject?.category})
        </span>
        <span>Status: VFS_ONLINE</span>
      </div>
    </div>
  );
};

export default Projects;
