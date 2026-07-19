import React, { useState, useRef, useEffect } from 'react';
import './DraggableWindow.css';

interface DraggableWindowProps {
  title: string;
  children: React.ReactNode;
  initialX?: number;
  initialY?: number;
  initialWidth?: number | string;
  initialHeight?: number | string;
  zIndex?: number;
  isFocused?: boolean;
  onFocus?: () => void;
  onClose?: () => void;
  isClosed?: boolean;
  isMinimized?: boolean;
  onMinimize?: () => void;
}

const DraggableWindow: React.FC<DraggableWindowProps> = ({
  title,
  children,
  initialX = 50,
  initialY = 50,
  initialWidth,
  initialHeight,
  zIndex = 10,
  isFocused = false,
  onFocus,
  onClose,
  isClosed = false,
  isMinimized = false,
  onMinimize,
}) => {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number }>({ startX: 0, startY: 0 });

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true);
    if (onFocus) onFocus();

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    dragRef.current = {
      startX: clientX - position.x,
      startY: clientY - position.y,
    };
  };

  const handleMouseMove = (e: MouseEvent | TouchEvent) => {
    if (!isDragging) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

    setPosition({
      x: clientX - dragRef.current.startX,
      y: clientY - dragRef.current.startY,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleMouseMove, { passive: false });
      window.addEventListener('touchend', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDragging]);

  if (isClosed) return null;

  return (
    <div
      className="window-container"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        zIndex: zIndex,
        width: initialWidth,
        height: initialHeight,
        display: isMinimized ? 'none' : 'flex'
      }}
      onMouseDown={onFocus}
      onTouchStart={onFocus}
    >
      <div
        className={`window-titlebar ${isFocused ? 'focused' : ''}`}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <span className="window-title-text">{title}</span>
        <div className="window-controls">
          <button
            className="window-control-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (onMinimize) onMinimize();
            }}
            title="Minimize"
          >
            _
          </button>
          <button
            className="window-control-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (onClose) onClose();
            }}
            title="Close"
          >
            X
          </button>
        </div>
      </div>
      <div className="window-content" style={{ display: 'block' }}>
        {children}
      </div>
    </div>
  );
};

export default DraggableWindow;
