import React, { useEffect, useState } from 'react';
import { useMedia } from '../os/useOS';

const MediaApp: React.FC<{ args?: string[] }> = ({ args }) => {
  const media = useMedia();
  const [library, setLibrary] = useState<any[]>([]);
  const track = media.getCurrentTrack();

  useEffect(() => {
    media.fetchLibrary().then(lib => {
      setLibrary(lib);
      // If launched with a file argument
      if (args && args.length > 0) {
        const filePath = args[0];
        const filename = filePath.split('\\').pop();
        // Check if it's in library
        const song = lib.find((s: any) => s.audioFile === filename || s.title === filename);
        if (song) {
          const queue = media.getQueue();
          if (!queue.find(s => s.id === song.id)) {
            media.enqueue(song);
            media.play(media.getQueue().length - 1);
          } else {
             media.play(queue.findIndex(s => s.id === song.id));
          }
        }
      }
    });
  }, [media, args]);

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const m = Math.floor(time / 60).toString().padStart(2, '0');
    const s = Math.floor(time % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const playSong = (song: any) => {
    const queue = media.getQueue();
    const existingIndex = queue.findIndex(s => s.id === song.id);
    if (existingIndex !== -1) {
      media.play(existingIndex);
    } else {
      media.enqueue(song);
      media.play(queue.length);
    }
  };

  return (
    <div style={{ padding: '10px', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#000', color: '#0f0', fontFamily: 'monospace' }}>
      
      {/* Player Header */}
      <div style={{ border: '1px solid #0f0', padding: '10px', marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
            {track ? `${track.artist} - ${track.title}` : 'WINAMP - Ready'}
          </div>
          <div>
            {formatTime(media.getCurrentTime())} / {formatTime(media.getDuration())}
          </div>
        </div>
        
        {/* Visualizer Mock */}
        {media.isPlaying() && (
           <div style={{ display: 'flex', gap: '2px', height: '30px', alignItems: 'flex-end' }}>
             {[...Array(10)].map((_, i) => (
                <div key={i} style={{ width: '5px', backgroundColor: '#0f0', height: `${Math.random() * 100}%`, transition: 'height 0.2s' }} />
             ))}
           </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <button onClick={() => media.prev()} style={{ background: '#333', color: '#0f0', border: '1px solid #0f0', cursor: 'pointer', padding: '5px' }}>⏮</button>
        <button onClick={() => media.togglePlay()} style={{ background: '#333', color: '#0f0', border: '1px solid #0f0', cursor: 'pointer', padding: '5px' }}>
          {media.isPlaying() ? '⏸' : '▶'}
        </button>
        <button onClick={() => media.next()} style={{ background: '#333', color: '#0f0', border: '1px solid #0f0', cursor: 'pointer', padding: '5px' }}>⏭</button>
        <button onClick={() => media.toggleShuffle()} style={{ background: media.isShuffle() ? '#0f0' : '#333', color: media.isShuffle() ? '#000' : '#0f0', border: '1px solid #0f0', cursor: 'pointer', padding: '5px' }}>🔀</button>
        <button onClick={() => media.toggleLoop()} style={{ background: media.isLoop() ? '#0f0' : '#333', color: media.isLoop() ? '#000' : '#0f0', border: '1px solid #0f0', cursor: 'pointer', padding: '5px' }}>🔁</button>
      </div>

      {/* Library */}
      <div style={{ flex: 1, overflowY: 'auto', border: '1px solid #0f0', padding: '5px' }}>
        <h3>Music Library</h3>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px dashed #0f0' }}>
              <th>Title</th>
              <th>Artist</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {library.map((song) => (
              <tr 
                key={song.id} 
                onClick={() => playSong(song)}
                style={{ 
                  cursor: 'pointer', 
                  backgroundColor: track?.id === song.id ? '#0f0' : 'transparent',
                  color: track?.id === song.id ? '#000' : '#0f0'
                }}
              >
                <td>{song.title}</td>
                <td>{song.artist}</td>
                <td>{formatTime(song.duration)}</td>
              </tr>
            ))}
            {library.length === 0 && (
              <tr>
                <td colSpan={3}>No songs found in /content/music/songs.json</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MediaApp;
