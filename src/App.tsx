import React, { useState, useEffect } from 'react';
import DraggableWindow from './components/DraggableWindow/DraggableWindow';
import Taskbar from './components/Taskbar/Taskbar';
import BootSequence from './components/BootSequence/BootSequence';

// Kernel imports
import { Kernel } from './os/Kernel';
import { useWindows } from './os/useOS';

import './App.css';

// SVGs for desktop icons
const FolderIcon = () => (
  <svg width="40" height="40" viewBox="0 0 32 32" style={{ filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.5))' }}>
    <path d="M2,6 L12,6 L14,10 L30,10 L30,26 L2,26 Z" fill="#ffcc00" stroke="#000" strokeWidth="1" />
    <path d="M2,10 L30,10" stroke="#fff" strokeWidth="1" />
  </svg>
);
const TextIcon = () => (
  <svg width="40" height="40" viewBox="0 0 32 32" style={{ filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.5))' }}>
    <path d="M6,2 L20,2 L26,8 L26,30 L6,30 Z" fill="#fff" stroke="#000" strokeWidth="1" />
    <path d="M20,2 L20,8 L26,8" fill="#ddd" stroke="#000" strokeWidth="1" />
    <line x1="10" y1="12" x2="22" y2="12" stroke="#000" strokeWidth="1" />
    <line x1="10" y1="16" x2="22" y2="16" stroke="#000" strokeWidth="1" />
  </svg>
);
const ExeIcon = () => (
  <svg width="40" height="40" viewBox="0 0 32 32" style={{ filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.5))' }}>
    <rect x="4" y="6" width="24" height="20" fill="#c0c0c0" stroke="#000" strokeWidth="1" />
    <rect x="4" y="6" width="24" height="6" fill="#000080" />
    <rect x="8" y="14" width="16" height="10" fill="#fff" stroke="#000" strokeWidth="1" />
    <circle cx="16" cy="19" r="3" fill="#ff0000" />
  </svg>
);

const ProjectIcon = () => (
  <svg width="40" height="40" viewBox="0 0 32 32" style={{ filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.5))' }}>
    <path d="M2,6 L12,6 L14,10 L30,10 L30,26 L2,26 Z" fill="#ffcc00" stroke="#000" strokeWidth="1" />
    <path d="M2,10 L30,10" stroke="#fff" strokeWidth="1" />
    <polygon points="16,13 18,17 22,17 19,20 20,24 16,21 12,24 13,20 10,17 14,17" fill="#000080" />
  </svg>
);

const App: React.FC = () => {
  const windows = useWindows();

  
  const [booting, setBooting] = useState(true);
  const [scale, setScale] = useState(1);
  const [desktopNodes, setDesktopNodes] = useState<any[]>([]);

  const loadDesktop = () => {
    try {
      const nodes = Kernel.fs.readDir('C:\\Users\\Niranjan\\Desktop');
      setDesktopNodes(nodes);
    } catch(e) {
      console.error("Failed to load desktop", e);
    }
  };

  const handleBootComplete = () => {
    setBooting(false);
    loadDesktop();
    // On boot, open INIT.EXE if it's a fresh start
    if (Kernel.windows.getAllWindows().length === 0) {
      Kernel.processes.launch('INIT.EXE');
    }
  };

  useEffect(() => {
    // If we're not booting (e.g. fast refresh during dev), load desktop immediately
    if (!booting) {
      loadDesktop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      if (width <= 768) {
        setIsMobile(true);
        setScale(1); // No scaling on mobile
      } else {
        setIsMobile(false);
        const scaleX = width / 1024;
        const scaleY = height / 768;
        setScale(Math.min(scaleX, scaleY));
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleIconDoubleClick = (node: any) => {
    if (node.type === 'shortcut') {
      const targetString = node.content.replace('shortcut:', '').trim();
      // Split by space for basic argument parsing
      const [executable, ...args] = targetString.split(' ');
      Kernel.processes.launch(executable, args.length > 0 ? args : undefined);
    } else if (node.type === 'folder') {
      Kernel.processes.launch('EXPLORER.EXE', [node.metadata.path]);
    } else {
      // Check if this file is actually a registered executable (e.g. ABOUT.TXT)
      if (Kernel.apps.get(node.metadata.name)) {
        Kernel.processes.launch(node.metadata.name);
      } else {
        // Find association in Registry for normal files
        const ext = node.metadata.extension ? `.${node.metadata.extension}` : '';
        const assoc = Kernel.registry.getValue('HKLM\\Software\\Classes', ext.toLowerCase());
        if (assoc && typeof assoc === 'string') {
          Kernel.processes.launch(assoc, [node.metadata.path]);
        } else {
          Kernel.processes.launch('NOTEPAD.EXE', [node.metadata.path]);
        }
      }
    }
  };

  const renderIcon = (type: string, name: string) => {
    if (name.includes('PROJECTS') || name.startsWith('Projects')) return <ProjectIcon />;
    if (name.endsWith('.TXT') || name.endsWith('.LOG')) return <TextIcon />;
    if (type === 'folder' || name.endsWith('.fld')) return <FolderIcon />;
    return <ExeIcon />;
  };

  if (booting) {
    return <BootSequence onComplete={handleBootComplete} />;
  }

  return (
    <div style={{
      width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center',
      alignItems: 'center', backgroundColor: '#000', overflow: 'hidden', position: 'fixed', top: 0, left: 0
    }}>
      <div 
        className="desktop-environment"
        style={isMobile ? {
          width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden'
        } : {
          width: '1024px', height: '768px', transform: `scale(${scale})`,
          transformOrigin: 'center center', position: 'relative', overflow: 'hidden'
        }}
      >
        <div className="desktop-icons">
          {desktopNodes.map((node) => (
            <div 
              key={node.metadata.path} 
              className="desktop-icon" 
              onDoubleClick={() => handleIconDoubleClick(node)}
              onTouchEnd={() => handleIconDoubleClick(node)}
            >
              <div className="icon-image">{renderIcon(node.type, node.metadata.name)}</div>
              <div className="icon-text">{node.metadata.name}</div>
            </div>
          ))}
        </div>

        {windows.map((win) => {
          const app = Kernel.apps.get(win.executable);
          if (!app) return null;
          const Component = app.component;

          return (
            <DraggableWindow
              key={win.id}
              title={win.title}
              initialX={win.x}
              initialY={win.y}
              initialWidth={win.width}
              initialHeight={win.height}
              zIndex={win.zIndex}
              isFocused={win.isFocused}
              isMinimized={win.isMinimized}
              onFocus={() => Kernel.windows.focus(win.id)}
              onClose={() => {
                Kernel.windows.close(win.id);
                // Also terminate the process for now, though eventually processes outlive windows.
                if (win.pid) Kernel.processes.kill(win.pid);
              }}
              onMinimize={() => Kernel.windows.minimize(win.id)}
            >
              {/* Pass the OS api down to the component if it needs it */}
              <Component openWindow={(target: string) => Kernel.processes.launch(target)} {...(win.componentProps || {})} />
            </DraggableWindow>
          );
        })}
        <Taskbar />
      </div>
    </div>
  );
};

export default App;
