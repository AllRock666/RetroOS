import React, { useEffect, useState } from 'react';

const MusicFavorites: React.FC = () => {
  const [favorites, setFavorites] = useState<{ artists: string[], albums: string[], songs: string[] } | null>(null);

  useEffect(() => {
    fetch('/content/music/favorites.json')
      .then(r => r.json())
      .then(setFavorites)
      .catch(e => console.warn('Could not load favorites', e));
  }, []);

  if (!favorites) {
    return <div style={{ padding: '20px' }}>Loading favorites...</div>;
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#fff', color: '#000', height: '100%', overflowY: 'auto' }}>
      <h2 style={{ borderBottom: '2px solid #000' }}>My Music Favorites</h2>
      
      <h3>Top Artists</h3>
      <ul>
        {favorites.artists.map((artist, i) => (
          <li key={i}>{artist}</li>
        ))}
      </ul>
      
      <h3>Favorite Albums</h3>
      <ul>
        {favorites.albums.map((album, i) => (
          <li key={i}>{album}</li>
        ))}
      </ul>

      <h3>Top Tracks</h3>
      <ul>
        {favorites.songs.map((song, i) => (
          <li key={i}>{song}</li>
        ))}
      </ul>
    </div>
  );
};

export default MusicFavorites;
