import React, { useState, useEffect, useRef } from 'react';
import './Taskbar.css';
import { useWindows, useOS } from '../../os/useOS';

const Taskbar: React.FC = () => {
  const os = useOS();
  const windows = useWindows();
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [isPlaying, setIsPlaying] = useState(false);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const startMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const int = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 1000);
    return () => clearInterval(int);
  }, []);

  // Close start menu if clicked outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target as Node)) {
        setStartMenuOpen(false);
      }
    };
    if (startMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [startMenuOpen]);

  const toggleMusic = () => {
    const newState = !isPlaying;
    setIsPlaying(newState);
    os.audio.toggle(newState);
    if (newState) {
      os.audio.playStartup();
    }
  };

  const handleWindowClick = (id: string) => {
    const win = windows.find(w => w.id === id);
    if (!win) return;
    
    if (win.isFocused) {
      os.windows.minimize(id);
    } else {
      if (win.isMinimized) os.windows.restore(id);
      os.windows.focus(id);
    }
  };

  const launchApp = (executable: string) => {
    os.processes.launch(executable);
    setStartMenuOpen(false);
  };

  const allApps = os.apps.getAll();

  return (
    <div className="taskbar">
      <div ref={startMenuRef} className="start-btn-container">
        <div 
          className={`start-btn ${startMenuOpen ? 'active' : ''}`} 
          onClick={() => setStartMenuOpen(!startMenuOpen)}
        >
          <img src="https://win98icons.alexmeub.com/icons/png/windows-0.png" alt="Start" style={{ width: 16, height: 16, marginRight: 4 }} />
          <span style={{ fontWeight: 'bold' }}>Start</span>
        </div>

        {startMenuOpen && (
          <div className="start-menu">
            <div className="start-menu-sidebar">
              <span>Windows 98</span>
            </div>
            <div className="start-menu-items">
              {allApps.map(app => (
                <div key={app.executable} className="start-menu-item" onClick={() => launchApp(app.executable)}>
                  <div className="start-menu-item-icon">
                    {app.icon === 'folder' ? '📁' : app.icon === 'text' ? '📄' : '⚙️'}
                  </div>
                  <span>{app.name}</span>
                </div>
              ))}
              <div className="start-menu-divider"></div>
              <div style={{ padding: '5px 10px', fontSize: '0.75rem', color: '#808080', borderBottom: '1px dashed #808080' }}>
                <b>Tip of the Day</b><br/>
                Type <code>help</code> inside TERMINAL.EXE.<br/>
                Some commands are intentionally undocumented.
              </div>
              <div className="start-menu-item" onClick={() => alert('Shutting down... Goodbye!')}>
                <div className="start-menu-item-icon">⏻</div>
                <span>Shut Down...</span>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="taskbar-windows">
        {windows.map(win => (
          <div 
            key={win.id} 
            className={`taskbar-window-btn ${win.isFocused ? 'active' : ''}`}
            onClick={() => handleWindowClick(win.id)}
            title={win.title}
          >
            {win.title}
          </div>
        ))}
      </div>

      <div className="taskbar-tray">
        <div className="tray-icon" onClick={toggleMusic} title="Toggle Audio Service">
          {isPlaying ? '🔊' : '🔇'}
        </div>
        <div className="tray-time">{time}</div>
      </div>
    </div>
  );
};

export default Taskbar;
