import React, { useState, useEffect } from 'react';
import './BootSequence.css';

interface BootSequenceProps {
  onComplete: () => void;
}

const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'BIOS' | 'POST' | 'WIN98' | 'DESKTOP'>('BIOS');
  const [memory, setMemory] = useState(0);

  useEffect(() => {
    // Phase 1: BIOS
    const biosTimer = setTimeout(() => {
      setPhase('POST');
    }, 1500);

    return () => clearTimeout(biosTimer);
  }, []);

  useEffect(() => {
    if (phase === 'POST') {
      let currentMem = 0;
      const memInterval = setInterval(() => {
        currentMem += 4096;
        if (currentMem >= 32768) { // 32MB RAM
          currentMem = 32768;
          clearInterval(memInterval);
          setTimeout(() => {
            setPhase('WIN98');
          }, 1500);
        }
        setMemory(currentMem);
      }, 50);

      return () => clearInterval(memInterval);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === 'WIN98') {
      const winTimer = setTimeout(() => {
        setPhase('DESKTOP');
      }, 3000);
      return () => clearTimeout(winTimer);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === 'DESKTOP') {
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 1000); // fade in duration
      return () => clearTimeout(finishTimer);
    }
  }, [phase, onComplete]);

  // Click anywhere to skip
  const handleSkip = () => {
    onComplete();
  };

  if (phase === 'DESKTOP') {
    return (
      <div className="boot-desktop-fade" onClick={handleSkip}>
        {/* Simple fade-out overlay */}
      </div>
    );
  }

  if (phase === 'WIN98') {
    return (
      <div className="boot-win98-screen" onClick={handleSkip}>
        <div className="boot-win98-logo">
          <h1>Microsoft</h1>
          <h2>Windows 98</h2>
        </div>
        <div className="boot-win98-progress">
          <div className="boot-win98-progress-bar"></div>
        </div>
      </div>
    );
  }

  // BIOS / POST
  return (
    <div className="boot-bios-screen" onClick={handleSkip}>
      <div className="bios-header">
        Award Modular BIOS v4.51PG, An Energy Star Ally<br />
        Copyright (C) 1984-98, Award Software, Inc.
      </div>
      
      <div className="bios-info">
        RETRO-OS V2.0 SYSTEM BIOS<br /><br />
        {phase === 'BIOS' ? (
          <>Detecting IDE Primary Master ... [Press DEL to enter SETUP]</>
        ) : (
          <>
            Main Processor : Pentium II(tm)<br />
            Memory Test : {memory}K OK<br />
            <br />
            {memory >= 32768 && (
              <>
                Detecting IDE Primary Master ... ST34311A<br />
                Detecting IDE Primary Slave  ... None<br />
                Detecting IDE Secondary Master ... CD-ROM 52X<br />
                Detecting IDE Secondary Slave  ... None<br />
                <br />
                Booting from Hard Disk...<br />
                Starting Windows 98...
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BootSequence;
