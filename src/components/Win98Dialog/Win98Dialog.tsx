import React from 'react';

interface Win98DialogProps {
  title: string;
  message: string;
  onClose: () => void;
  variant?: 'error' | 'info';
}

const Win98Dialog: React.FC<Win98DialogProps> = ({
  title,
  message,
  onClose,
  variant = 'error',
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: 'min(380px, 92vw)',
          backgroundColor: '#c0c0c0',
          borderTop: '2px solid #ffffff',
          borderLeft: '2px solid #ffffff',
          borderRight: '2px solid #000000',
          borderBottom: '2px solid #000000',
          boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #808080, 3px 3px 0 rgba(0,0,0,0.4)',
          fontFamily: 'var(--font-sans)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            background: 'linear-gradient(90deg, #000080 0%, #1084d0 100%)',
            color: '#ffffff',
            fontWeight: 'bold',
            fontSize: '13px',
            padding: '3px 6px',
            margin: '2px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>{title}</span>
          <button
            type="button"
            className="window-control-btn"
            onClick={onClose}
            aria-label="Close dialog"
          >
            X
          </button>
        </div>

        <div style={{ padding: '14px 12px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <div
            aria-hidden="true"
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: variant === 'error' ? '#cc0000' : '#000080',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '16px',
              flexShrink: 0,
              border: '1px solid #000000',
            }}
          >
            {variant === 'error' ? '✕' : 'i'}
          </div>
          <div style={{ fontSize: '12px', color: '#000', lineHeight: 1.45, wordBreak: 'break-word' }}>
            {message}
          </div>
        </div>

        <div style={{ padding: '0 12px 12px', display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="win98-button"
            onClick={onClose}
            autoFocus
            style={{ minWidth: '76px', padding: '4px 16px', fontWeight: 'bold' }}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default Win98Dialog;
