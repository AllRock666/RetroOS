import React from 'react';

const Links: React.FC = () => {
  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ textAlign: 'center', color: '#000080' }}>HYPERLINKS</h2>
      <br />
      <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: '1fr 1fr' }}>
        <a href="https://github.com/AllRock666" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ GitHub ]</div>
        </a>
        <a href="https://www.linkedin.com/in/niranjanambi" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ LinkedIn ]</div>
        </a>
        <a href="#" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ Resume ]</div>
        </a>
        <a href="mailto:email@example.com" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ Email ]</div>
        </a>
        <a href="https://leetcode.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ LeetCode ]</div>
        </a>
        <a href="https://codeforces.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ Codeforces ]</div>
        </a>
        <a href="https://hackerrank.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ HackerRank ]</div>
        </a>
        <a href="#" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ Roadmaps ]</div>
        </a>
        <a href="#" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', gridColumn: '1 / -1' }}>
          <div style={{ border: '1px solid #808080', padding: '10px', textAlign: 'center' }}>[ Resume PDF ]</div>
        </a>
      </div>
      
      <br />
      <h3>Webrings & Affiliates</h3>
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ width: '88px', height: '31px', flexShrink: 0, background: 'blue', color: 'white', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid white' }}>IE 4.0</div>
        <div style={{ width: '88px', height: '31px', flexShrink: 0, background: 'orange', color: 'black', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid white' }}>HTML 4.0</div>
        <div style={{ width: '88px', height: '31px', flexShrink: 0, background: 'black', color: 'yellow', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid yellow' }}>Linux</div>
      </div>
    </div>
  );
};

export default Links;
