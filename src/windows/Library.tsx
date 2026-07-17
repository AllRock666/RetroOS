import React from 'react';

const Library: React.FC = () => {
  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ textAlign: 'center', color: '#000080' }}>PERSONAL_LIBRARY.DB</h2>
      <br />
      <h3>Bookshelf</h3>
      <table style={{ width: '100%', marginTop: '10px', borderCollapse: 'collapse', textAlign: 'left' }}>
        <tbody>
          <tr><td style={{ padding: '4px 0', color: '#ffb300' }}>★★★★★</td><td>The Stranger</td></tr>
          <tr><td style={{ padding: '4px 0', color: '#ffb300' }}>★★★★★</td><td>The Metamorphosis</td></tr>
          <tr><td style={{ padding: '4px 0', color: '#ffb300' }}>★★★★★</td><td>The World as Will and Representation</td></tr>
          <tr><td style={{ padding: '4px 0', color: '#ffb300' }}>★★★★★</td><td>48 Laws of Power</td></tr>
          <tr><td style={{ padding: '4px 0', color: '#ffb300' }}>★★★★★</td><td>The Laws of Human Nature</td></tr>
          <tr><td style={{ padding: '4px 0', color: '#ffb300' }}>★★★★☆</td><td>East of Eden</td></tr>
          <tr><td style={{ padding: '4px 0', color: '#ffb300' }}>★★★★☆</td><td>To the Lighthouse</td></tr>
        </tbody>
      </table>
      <br />
      <h3>Currently Reading</h3>
      <ul style={{ listStyle: 'none', paddingLeft: 0, marginTop: '10px' }}>
        <li style={{ marginBottom: '5px' }}>&gt; Carl Jung</li>
        <li style={{ marginBottom: '5px' }}>&gt; Operating Systems books</li>
        <li style={{ marginBottom: '5px' }}>&gt; Cybersecurity papers</li>
      </ul>
      <br />
      <p style={{ fontStyle: 'italic', color: '#808080' }}>
        "A reader lives a thousand lives before he dies."
      </p>
    </div>
  );
};

export default Library;
