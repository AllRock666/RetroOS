import React, { useState, useEffect, useRef } from 'react';
import './Taskbar.css';
import { useWindows, useOS } from '../../os/useOS';

const WinFlagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" style={{ marginRight: 4, flexShrink: 0 }} aria-hidden="true">
    <rect x="1" y="2" width="6" height="5" fill="#ff0000" stroke="#000" strokeWidth="0.6" />
    <rect x="8" y="2" width="6" height="5" fill="#00aa00" stroke="#000" strokeWidth="0.6" />
    <rect x="1" y="8" width="6" height="5" fill="#0000cc" stroke="#000" strokeWidth="0.6" />
    <rect x="8" y="8" width="6" height="5" fill="#ffcc00" stroke="#000" strokeWidth="0.6" />
  </svg>
);

const Taskbar: React.FC = () => {
  const os = useOS();
  const windows = useWindows();
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const startMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const int = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 1000);
    return () => clearInterval(int);
  }, []);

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
      <div
        ref={startMenuRef}
        className="start-btn-container"
        onKeyDown={(e) => {
          if (e.key === 'Escape' && startMenuOpen) {
            e.preventDefault();
            setStartMenuOpen(false);
            (startMenuRef.current?.querySelector('.start-btn') as HTMLElement | null)?.focus();
          }
        }}
      >
        <div
          className={`start-btn ${startMenuOpen ? 'active' : ''}`}
          role="button"
          tabIndex={0}
          aria-haspopup="menu"
          aria-expanded={startMenuOpen}
          onClick={() => setStartMenuOpen(!startMenuOpen)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setStartMenuOpen(!startMenuOpen);
            }
          }}
        >
          <WinFlagIcon />
          <span style={{ fontWeight: 'bold' }}>Start</span>
        </div>

        {startMenuOpen && (
          <div className="start-menu" role="menu" aria-label="Start menu">
            <div className="start-menu-sidebar" aria-hidden="true">
              <span>Windows 98</span>
            </div>
            <div className="start-menu-items" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              {allApps.map(app => (
                <div
                  key={app.executable}
                  className="start-menu-item"
                  role="menuitem"
                  tabIndex={0}
                  onClick={() => launchApp(app.executable)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      launchApp(app.executable);
                    }
                  }}
                >
                  <div className="start-menu-item-icon" aria-hidden="true">
                    {app.icon === 'folder' ? '📁' : app.icon === 'text' ? '📄' : '⚙️'}
                  </div>
                  <span>{app.name}</span>
                </div>
              ))}
              <div className="start-menu-divider"></div>
              <a href="/" className="start-menu-item" role="menuitem" style={{ textDecoration: 'none' }}>
                <div className="start-menu-item-icon" aria-hidden="true">🏠</div>
                <span>Classic Homepage (/)</span>
              </a>
              <div style={{ padding: '5px 10px', fontSize: '0.75rem', color: '#808080', borderBottom: '1px dashed #808080' }}>
                <b>Tip of the Day</b><br />
                Type <code>help</code> inside TERMINAL.EXE.<br />
                Some commands are intentionally undocumented.
              </div>
              <div
                className="start-menu-item"
                role="menuitem"
                tabIndex={0}
                onClick={() => { window.location.href = '/'; }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.location.href = '/';
                  }
                }}
              >
                <div className="start-menu-item-icon" aria-hidden="true">⏻</div>
                <span>Exit to Homepage</span>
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
            role="button"
            tabIndex={0}
            aria-pressed={win.isFocused && !win.isMinimized}
            onClick={() => handleWindowClick(win.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleWindowClick(win.id);
              }
            }}
            title={win.title}
          >
            {win.title}
          </div>
        ))}
      </div>

      <div className="taskbar-tray">
        <a
          href="/"
          style={{ fontSize: '11px', color: '#000080', fontWeight: 'bold', textDecoration: 'underline', whiteSpace: 'nowrap' }}
          title="Return to Neocities Homepage (/)"
        >
          ← /
        </a>
        <div className="tray-time">{time}</div>
      </div>
    </div>
  );
};

export default Taskbar;
