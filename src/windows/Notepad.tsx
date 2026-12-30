import React, { useState, useEffect } from 'react';
import { useOS } from '../os/useOS';
import Win98Dialog from '../components/Win98Dialog/Win98Dialog';

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={keyIdx++}
          style={{
            backgroundColor: '#f1f3f5',
            border: '1px solid #dee2e6',
            padding: '0 4px',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px'
          }}
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={keyIdx++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={keyIdx++}>{token.slice(1, -1)}</em>);
    }
    lastIdx = tokenRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }
  return parts;
}

function renderBasicMarkdown(markdown: string): React.ReactNode {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre
          key={`code-${i}`}
          style={{
            backgroundColor: '#f1f3f5',
            border: '1px solid #adb5bd',
            padding: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            overflowX: 'auto',
            margin: '8px 0'
          }}
        >
          {codeLines.join('\n')}
        </pre>
      );
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInlineMarkdown(headingMatch[2]);
      const sizes: Record<number, string> = { 1: '18px', 2: '15px', 3: '13px' };
      elements.push(
        <div
          key={`h-${i}`}
          style={{
            fontSize: sizes[level] || '13px',
            fontWeight: 'bold',
            color: '#000080',
            borderBottom: level === 1 ? '1px solid #808080' : 'none',
            paddingBottom: level === 1 ? '3px' : 0,
            margin: '8px 0 4px'
          }}
        >
          {content}
        </div>
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      elements.push(<hr key={`hr-${i}`} style={{ borderColor: '#808080', margin: '8px 0' }} />);
      i++;
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*[-*]\s+/, '');
        items.push(<li key={`li-${i}`}>{renderInlineMarkdown(itemText)}</li>);
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} style={{ margin: '4px 0 8px', paddingLeft: '20px' }}>
          {items}
        </ul>
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Paragraph
    elements.push(
      <p key={`p-${i}`} style={{ margin: '0 0 8px', lineHeight: 1.5 }}>
        {renderInlineMarkdown(line)}
      </p>
    );
    i++;
  }

  return elements.length > 0 ? elements : <span style={{ color: '#666', fontStyle: 'italic' }}>(Empty file)</span>;
}

const Notepad: React.FC<{ args?: string[]; pid: number }> = ({ args, pid }) => {
  const os = useOS();
  const [content, setContent] = useState('');
  const [dialogError, setDialogError] = useState<string | null>(null);
  const [filePath, setFilePath] = useState<string>('C:\\Users\\Niranjan\\Documents\\Untitled.txt');

  const ext = filePath.includes('.') ? filePath.split('.').pop()!.toLowerCase() : '';
  const isRegistryFile = ext === 'reg';
  const isMarkdownFile = ext === 'md';

  const [markdownPreview, setMarkdownPreview] = useState<boolean>(true);
  const [statusMessage, setStatusMessage] = useState<string>('Saves in your browser (localStorage) only.');

  useEffect(() => {
    if (args && args.length > 0) {
      const path = args[0];
      setFilePath(path);
      const pathExt = path.includes('.') ? path.split('.').pop()!.toLowerCase() : '';
      setMarkdownPreview(pathExt === 'md');
      setStatusMessage(
        pathExt === 'reg'
          ? 'Read-only registry file (execution disabled).'
          : 'Saves in your browser (localStorage) only.'
      );
      try {
        const fileContent = os.fs.readFile(path);
        setContent(typeof fileContent === 'string' ? fileContent : String(fileContent ?? ''));
      } catch (err: any) {
        if (!err.message?.includes('not found')) {
          setDialogError(err.message || 'Could not read file.');
        }
      }
    }
  }, [args, os, pid]);

  const handleSave = () => {
    if (isRegistryFile) return;
    const success = os.fs.saveFile(filePath, content);
    if (!success) {
      setDialogError('Failed to save file locally.');
    } else {
      setStatusMessage(`Saved to browser storage (${new Date().toLocaleTimeString()}).`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#fff', border: '1px solid #000' }}>
      <div style={{ display: 'flex', backgroundColor: '#c0c0c0', padding: '2px 4px', borderBottom: '1px solid #808080', userSelect: 'none', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        {!isRegistryFile ? (
          <button
            type="button"
            className="win98-button"
            style={{ padding: '1px 8px', fontSize: '12px' }}
            onClick={handleSave}
          >
            <u>F</u>ile (Save)
          </button>
        ) : (
          <span
            style={{
              padding: '1px 8px',
              fontSize: '11px',
              fontWeight: 'bold',
              backgroundColor: '#dfdfdf',
              border: '1px solid #808080',
              color: '#333'
            }}
          >
            [Read-Only]
          </span>
        )}

        {isMarkdownFile && (
          <button
            type="button"
            className="win98-button"
            style={{ padding: '1px 8px', fontSize: '12px' }}
            onClick={() => setMarkdownPreview((prev) => !prev)}
          >
            {markdownPreview ? 'Edit Source' : 'View Formatted'}
          </button>
        )}

        <div style={{ cursor: 'default', fontSize: '12px', color: '#333' }}>
          {isRegistryFile ? 'Plain Text (Registry Safe View)' : isMarkdownFile ? 'Markdown Viewer' : 'Text Viewer'}
        </div>
      </div>

      {isMarkdownFile && markdownPreview ? (
        <div
          style={{
            flexGrow: 1,
            padding: '10px 12px',
            overflowY: 'auto',
            backgroundColor: '#ffffff',
            color: '#000000',
            fontFamily: 'var(--font-sans)',
            fontSize: '13px'
          }}
        >
          {renderBasicMarkdown(content)}
        </div>
      ) : (
        <textarea
          value={content}
          readOnly={isRegistryFile}
          onChange={(e) => {
            if (!isRegistryFile) setContent(e.target.value);
          }}
          style={{
            flexGrow: 1,
            border: 'none',
            outline: 'none',
            resize: 'none',
            padding: '6px',
            fontFamily: 'monospace',
            fontSize: '14px',
            width: '100%',
            height: '100%',
            backgroundColor: isRegistryFile ? '#f5f5f5' : '#fff',
            color: '#000',
            boxSizing: 'border-box'
          }}
        />
      )}

      <div
        style={{
          backgroundColor: '#dfdfdf',
          borderTop: '1px solid #808080',
          padding: '2px 6px',
          fontSize: '11px',
          color: '#333',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '8px'
        }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{filePath}</span>
        <span style={{ whiteSpace: 'nowrap' }}>{statusMessage}</span>
      </div>

      {dialogError && (
        <Win98Dialog
          title="Notepad"
          message={dialogError}
          onClose={() => setDialogError(null)}
        />
      )}
    </div>
  );
};

export default Notepad;
