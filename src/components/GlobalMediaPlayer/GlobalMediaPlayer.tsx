import React, { useState } from 'react';
import { useMedia } from '../../os/useOS';

const GlobalMediaPlayer: React.FC = () => {
  const media = useMedia();
  const track = media.getCurrentTrack();
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <div 
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '40px',
          right: '10px',
          zIndex: 9999,
          background: '#c0c0c0',
          border: '2px solid',
          borderColor: '#dfdfdf #000000 #000000 #dfdfdf',
          padding: '2px 5px',
          cursor: 'pointer',
          fontSize: '11px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}
      >
        🎵 {track ? 'Playing...' : 'Media'}
      </div>
    );
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const m = Math.floor(time / 60).toString().padStart(2, '0');
    const s = Math.floor(time % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '40px',
      right: '10px',
      width: '250px',
      background: '#222',
      color: '#0f0',
      fontFamily: 'monospace',
      zIndex: 9999,
      border: '2px solid #555',
      boxShadow: '2px 2px 5px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Title bar */}
      <div style={{ background: '#000080', color: '#fff', padding: '2px 5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', fontWeight: 'bold' }}>
        <span>WINAMP Mini</span>
        <div style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)}>_</div>
      </div>
      
      <div style={{ padding: '5px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '10px' }}>
          {track ? `${track.artist} - ${track.title}` : 'No track selected'}
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}>
          <span>{formatTime(media.getCurrentTime())}</span>
          <span>{formatTime(media.getDuration())}</span>
        </div>

        <div style={{ display: 'flex', gap: '2px' }}>
          <button onClick={() => media.prev()} style={{ flex: 1, background: '#333', color: '#0f0', border: '1px solid #555', cursor: 'pointer' }}>⏮</button>
          <button onClick={() => media.togglePlay()} style={{ flex: 1, background: '#333', color: '#0f0', border: '1px solid #555', cursor: 'pointer' }}>
            {media.isPlaying() ? '⏸' : '▶'}
          </button>
          <button onClick={() => media.next()} style={{ flex: 1, background: '#333', color: '#0f0', border: '1px solid #555', cursor: 'pointer' }}>⏭</button>
        </div>
      </div>
    </div>
  );
};

export default GlobalMediaPlayer;
