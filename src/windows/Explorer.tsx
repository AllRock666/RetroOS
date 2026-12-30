import React, { useState, useEffect } from 'react';
import { useOS } from '../os/useOS';
import { openVFSNode } from '../os/openFile';
import type { VFSNode } from '../os/VFS';
import Win98Dialog from '../components/Win98Dialog/Win98Dialog';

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
  const [nodes, setNodes] = useState<VFSNode[]>([]);
  const [dialogError, setDialogError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const dirNodes = os.fs.readDir(currentPath);
      setNodes(dirNodes);
    } catch (e: any) {
      setNodes([]);
      setDialogError(e?.message || `Cannot open "${currentPath}".`);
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

  const handleDoubleClick = (node: VFSNode) => {
    const result = openVFSNode(node, handleNavigate);
    if (!result.ok && result.error) {
      setDialogError(result.error);
    }
  };

  const renderIcon = (node: VFSNode) => {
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
            className="explorer-item"
            role="button"
            tabIndex={0}
            aria-label={`Open ${node.metadata.name}`}
            onDoubleClick={() => handleDoubleClick(node)}
            onTouchEnd={() => handleDoubleClick(node)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleDoubleClick(node);
              }
            }}
            style={{
              width: '80px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              cursor: 'default',
              padding: '4px',
              color: '#000'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#000080';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#000000';
            }}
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

      {dialogError && (
        <Win98Dialog
          title="Windows Explorer"
          message={dialogError}
          onClose={() => setDialogError(null)}
        />
      )}
    </div>
  );
};

export default Explorer;
