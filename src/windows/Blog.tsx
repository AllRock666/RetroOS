import React, { useState } from 'react';

const posts = [
  { title: 'Why I Built My Portfolio Like Windows 98', date: '2026-07-17', file: 'portfolio.txt' },
  { title: 'Reverse Engineering Is More Creative Than People Think', date: '2026-07-16', file: 'reverse_engineering.txt' },
  { title: 'What AI Changed About Learning Programming', date: '2026-07-15', file: 'ai_learning.txt' },
  { title: 'Understanding Computers Instead of Frameworks', date: '2026-07-14', file: 'computers.txt' },
  { title: 'How Building a Filesystem Changed My Thinking', date: '2026-07-13', file: 'filesystem.txt' },
  { title: 'Lessons From Writing My Own Operating System Simulator', date: '2026-07-12', file: 'os_sim.txt' },
  { title: 'Rust Made Me Think Differently', date: '2026-07-11', file: 'rust.txt' },
  { title: 'Why Every Programmer Should Learn Networking', date: '2026-07-10', file: 'networking.txt' },
  { title: 'Things College Doesn\'t Teach About Software Engineering', date: '2026-07-09', file: 'college.txt' },
  { title: 'My Journey Into Cybersecurity', date: '2026-07-08', file: 'cyber.txt' }
];

const Blog: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ color: '#000080' }}>DEVLOG_ARCHIVE</h2>
      
      {selected === null ? (
        <ul>
          {posts.map((p, i) => (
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
          <h3>{posts[selected].title}</h3>
          <p style={{ color: '#808080' }}>{posts[selected].date} | {posts[selected].file}</p>
          <hr style={{ margin: '10px 0', borderColor: '#808080' }} />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            <br /><br />
            &gt; SYSTEM ERROR: Content corrupted.
            &gt; Attempting recovery...
            &gt; Failed.
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
