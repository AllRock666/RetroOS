import React, { useState, useEffect } from 'react';
import { useOS } from '../os/useOS';

// Basic icons for Explorer
const FolderIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <path d="M2,6 L12,6 L14,10 L30,10 L30,26 L2,26 Z" fill="#ffcc00" stroke="#000" strokeWidth="1" />
  </svg>
);
const FileIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <path d="M6,2 L20,2 L26,8 L26,30 L6,30 Z" fill="#fff" stroke="#000" strokeWidth="1" />
  </svg>
);
const ExeIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32">
    <rect x="4" y="6" width="24" height="20" fill="#c0c0c0" stroke="#000" strokeWidth="1" />
    <rect x="8" y="14" width="16" height="10" fill="#fff" stroke="#000" strokeWidth="1" />
  </svg>
);

const Explorer: React.FC<{ args?: string[] }> = ({ args }) => {
  const os = useOS();
  const initialPath = args && args.length > 0 ? args[0] : 'C:\\';
  const [currentPath, setCurrentPath] = useState(initialPath);
  const [nodes, setNodes] = useState<any[]>([]);

  useEffect(() => {
    try {
      const dirNodes = os.fs.readDir(currentPath);
      setNodes(dirNodes);
    } catch (e) {
      console.error(e);
      setNodes([]);
    }
  }, [currentPath, os]);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const handleNavigateUp = () => {
    if (currentPath === 'C:\\' || currentPath === 'C:') return;
    const parts = currentPath.split('\\');
    parts.pop();
    const newPath = parts.join('\\') || 'C:\\';
    handleNavigate(newPath);
  };

  const handleDoubleClick = (node: any) => {
    if (node.type === 'folder') {
      handleNavigate(node.metadata.path);
    } else if (node.type === 'shortcut') {
      const target = node.content.replace('shortcut:', '');
      os.processes.launch(target);
    } else if (node.type === 'executable') {
      os.processes.launch(node.metadata.name);
    } else {
      // Find association in Registry
      const ext = node.metadata.extension ? `.${node.metadata.extension}` : '';
      const lowerExt = ext.toLowerCase();
      const associatedApp = os.registry.getValue('HKLM\\Software\\Classes', lowerExt) as string;
      
      if (associatedApp) {
        os.processes.launch(associatedApp, [node.metadata.path]);
      } else if (['.txt', '.log', '.cfg', '.dat', '.htm', '.sys'].includes(lowerExt)) {
        os.processes.launch('NOTEPAD.EXE', [node.metadata.path]);
      } else {
        const dbg = Object.keys(os.registry.exportState()['HKLM']?.subkeys['Software']?.subkeys['Classes']?.values || {}).join(',');
        alert(`No application associated with ${ext} files. Registry has: ${dbg}`);
      }
    }
  };

  const renderIcon = (node: any) => {
    if (node.type === 'folder') return <FolderIcon />;
    if (node.type === 'executable' || node.type === 'shortcut') return <ExeIcon />;
    return <FileIcon />;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#fff', border: 'inset 2px' }}>
      
      {/* Toolbar */}
      <div style={{ backgroundColor: '#c0c0c0', borderBottom: 'outset 2px', padding: '4px', display: 'flex', gap: '4px', alignItems: 'center' }}>
        <button onClick={handleNavigateUp} disabled={currentPath === 'C:\\'} style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '16px', marginRight: '4px' }}>📁</span> Up
        </button>
        <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>Address:</span>
        <input 
          type="text" 
          value={currentPath} 
          readOnly 
          style={{ flexGrow: 1, padding: '2px', border: 'inset 2px' }} 
        />
      </div>

      {/* Main View */}
      <div style={{ flexGrow: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: '10px' }}>
        {nodes.map(node => (
          <div 
            key={node.metadata.name} 
            onDoubleClick={() => handleDoubleClick(node)}
            onTouchEnd={() => handleDoubleClick(node)}
            style={{ 
              width: '80px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center', 
              cursor: 'default',
              padding: '4px'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#000080'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <div style={{ pointerEvents: 'none' }}>{renderIcon(node)}</div>
            <div style={{ marginTop: '4px', fontSize: '12px', wordBreak: 'break-word', pointerEvents: 'none' }}>
              {node.metadata.name}
            </div>
          </div>
        ))}
        {nodes.length === 0 && (
          <div style={{ color: '#808080', fontStyle: 'italic', padding: '10px' }}>This folder is empty.</div>
        )}
      </div>
      
      {/* Status Bar */}
      <div style={{ backgroundColor: '#c0c0c0', borderTop: 'outset 2px', padding: '2px 5px', fontSize: '12px' }}>
        {nodes.length} object(s)
      </div>
    </div>
  );
};

export default Explorer;
