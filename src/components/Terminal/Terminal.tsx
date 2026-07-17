import React, { useState, useRef, useEffect } from 'react';
import './Terminal.css';
import { useOS } from '../../os/useOS';

interface TerminalProps {
  onCommand?: (command: string) => void;
}

const Terminal: React.FC<TerminalProps> = ({ onCommand }) => {
  const os = useOS();
  const [cwd, setCwd] = useState('C:\\Users\\Niranjan');
  const [history, setHistory] = useState<{ type: 'input' | 'output'; text: string | React.ReactNode; cwd?: string }[]>([
    { type: 'output', text: 'Retro OS MS-DOS Prompt' },
    { type: 'output', text: 'Type "help" for a list of available commands.' }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const resolvePath = (target: string): string => {
    if (target.startsWith('C:\\')) return target;
    if (target === '\\' || target === '/') return 'C:\\';
    if (target === '..') {
      if (cwd === 'C:\\') return cwd;
      const parts = cwd.split('\\');
      parts.pop();
      return parts.join('\\') || 'C:\\';
    }
    return `${cwd}\\${target}`.replace(/\\\\/g, '\\');
  };

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    setHistory(prev => [...prev, { type: 'input', text: trimmed, cwd }]);
    if (onCommand) onCommand(trimmed);

    const args = trimmed.split(' ').filter(Boolean);
    const command = args[0].toLowerCase();
    
    let output: React.ReactNode = '';

    try {
      switch (command) {
        case 'help':
          output = (
            <div>
              Available commands: <br />
              - help: Show this message <br />
              - dir / ls: List directory contents <br />
              - cd: Change directory <br />
              - type / cat: Read a file <br />
              - clear / cls: Clear terminal <br />
              - ver: Display OS version <br />
              - [executable]: Launch an executable
            </div>
          );
          break;
        case 'coffee':
          output = 'No coffee detected.\n\nInitiating emergency debugging mode...';
          break;
        case 'life':
          output = '42';
          break;
        case 'sudo':
          output = 'Nice try.\n\nYou\'re not root.';
          break;
        case 'fortune':
          output = '"The quieter you become,\nthe more you are able to hear."';
          break;
        case 'motivation':
          output = 'Go write code.\n\nReading another productivity article won\'t help.';
          break;
        case 'cls':
        case 'clear':
          setHistory([]);
          return;
        case 'ver':
          output = 'Retro OS [Version 2.0.0]';
          break;
        case 'nowplaying':
          const t = os.media.getCurrentTrack();
          output = t ? `Now Playing\n${t.artist} - ${t.title}` : 'No track playing.';
          break;
        case 'play':
          os.media.play();
          output = 'Playback started.';
          break;
        case 'pause':
          os.media.pause();
          output = 'Playback paused.';
          break;
        case 'next':
          os.media.next();
          output = 'Skipped to next track.';
          break;
        case 'prev':
          os.media.prev();
          output = 'Skipped to previous track.';
          break;
        case 'shuffle':
          os.media.toggleShuffle();
          output = `Shuffle is now ${os.media.isShuffle() ? 'ON' : 'OFF'}.`;
          break;
        case 'music':
          os.processes.launch('WINAMP.EXE');
          output = 'Launched WINAMP.EXE.';
          break;
        case 'cd':
          if (!args[1]) {
            output = cwd;
          } else {
            const targetPath = resolvePath(args[1]);
            const node = os.fs.getNode(targetPath);
            if (node && node.type === 'folder') {
              setCwd(targetPath);
            } else {
              output = 'The system cannot find the path specified.';
            }
          }
          break;
        case 'dir':
        case 'ls':
          const targetDir = args[1] ? resolvePath(args[1]) : cwd;
          try {
            const nodes = os.fs.readDir(targetDir);
            output = (
              <div>
                Directory of {targetDir}<br/><br/>
                {nodes.map(n => (
                  <div key={n.metadata.name} style={{ display: 'flex' }}>
                    <span style={{ width: '80px' }}>{n.type === 'folder' ? '<DIR>' : ''}</span>
                    <span>{n.metadata.name}</span>
                  </div>
                ))}
                <br/>
                {nodes.length} File(s)
              </div>
            );
          } catch (e) {
            output = 'File Not Found';
          }
          break;
        case 'cat':
        case 'type':
          if (!args[1]) {
            output = 'The system cannot find the file specified.';
          } else {
            const targetPath = resolvePath(args[1]);
            const content = os.fs.readFile(targetPath);
            output = <div style={{ whiteSpace: 'pre-wrap' }}>{content}</div>;
          }
          break;
        default:
          // Try to launch as executable
          const fullCmd = args[0].toUpperCase().endsWith('.EXE') ? args[0].toUpperCase() : args[0].toUpperCase() + '.EXE';
          const apps = os.apps.getAll().map(a => a.executable.toUpperCase());
          
          if (apps.includes(fullCmd)) {
            os.processes.launch(fullCmd, args.slice(1));
            output = `Launching ${fullCmd}...`;
          } else if (os.fs.getNode(resolvePath(args[0]))) {
             // File exists but isn't an executable string, try to launch associated program
             os.processes.launch('EXPLORER.EXE', [resolvePath(args[0])]);
          } else {
            os.audio.playError();
            output = `'${command}' is not recognized as an internal or external command, operable program or batch file.`;
          }
      }
    } catch (e: any) {
      output = e.message || 'An error occurred.';
    }

    if (output) {
      setHistory(prev => [...prev, { type: 'output', text: output }]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="terminal-container" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-output">
        {history.map((item, i) => (
          <div key={i} className={`terminal-line ${item.type}`}>
            {item.type === 'input' && <span className="terminal-prompt">{item.cwd}&gt;</span>}
            {item.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="terminal-input-line">
        <span className="terminal-prompt">{cwd}&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="terminal-input"
          autoFocus
          spellCheck="false"
          autoComplete="off"
        />
      </div>
    </div>
  );
};

export default Terminal;
