import React from 'react';

const Anime: React.FC = () => {
  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ textAlign: 'center', color: '#000080' }}>WEEB.DAT</h2>
      <br />
      <h3>Current Favorites</h3>
      <ul>
        <li>Steins;Gate</li>
        <li>Attack on Titan</li>
        <li>Code Geass</li>
        <li>Death Note</li>
        <li>Monster</li>
        <li>Oregairu</li>
        <li>Days with My Stepsister</li>
      </ul>
      <br />
      <h3>Current Reading</h3>
      <ul>
        <li>Days with My Stepsister (LN)</li>
      </ul>
      <br />
      <h3>Watching</h3>
      <ul>
        <li>Updating...</li>
      </ul>
    </div>
  );
};

export default Anime;
