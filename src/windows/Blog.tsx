import React, { useState } from 'react';

interface BlogPost {
  title: string;
  date: string;
  file: string;
  content: string;
}

const posts: BlogPost[] = [];

const Blog: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const visiblePosts = posts.filter((p) => p.content.trim().length > 0);

  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ color: '#000080' }}>DEVLOG_ARCHIVE</h2>

      {visiblePosts.length === 0 ? (
        <p style={{ color: '#555', fontStyle: 'italic' }}>No posts published yet.</p>
      ) : selected === null ? (
        <ul>
          {visiblePosts.map((p, i) => (
            <li key={i} style={{ marginBottom: '10px' }}>
              <span style={{ color: '#808080' }}>{p.date}</span> -
              <span
                style={{ color: '#000080', cursor: 'pointer', textDecoration: 'underline', marginLeft: '5px' }}
                onClick={() => setSelected(i)}
              >
                {p.title}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div>
          <button className="win98-button" onClick={() => setSelected(null)}>← BACK</button>
          <br /><br />
          <h3>{visiblePosts[selected].title}</h3>
          <p style={{ color: '#808080' }}>{visiblePosts[selected].date} | {visiblePosts[selected].file}</p>
          <hr style={{ margin: '10px 0', borderColor: '#808080' }} />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>
            {visiblePosts[selected].content}
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
