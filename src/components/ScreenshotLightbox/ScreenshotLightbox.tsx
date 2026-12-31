import React, { useEffect, useRef } from 'react';
import type { LightboxImage } from './useScreenshotLightbox';

interface ScreenshotLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({ image, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (image) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [image]);

  const handleClose = () => {
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="neo-lightbox-dialog"
      aria-labelledby="neo-lightbox-title"
      onClose={handleClose}
      onClick={handleBackdropClick}
    >
      {image && (
        <div className="neo-box neo-lightbox-window">
          <div className="neo-titlebar">
            <span id="neo-lightbox-title" className="neo-lightbox-title">
              {image.title} — Image Viewer
            </span>
            <button
              type="button"
              className="neo-win-close"
              aria-label="Close enlarged screenshot"
              onClick={() => dialogRef.current?.close()}
            >
              ✕
            </button>
          </div>
          <div className="neo-lightbox-body">
            <div className="neo-sunken neo-lightbox-img-wrap">
              <img
                src={image.src}
                alt={image.alt}
                className="neo-lightbox-img"
              />
            </div>
            <div className="neo-lightbox-footer">
              <span className="neo-lightbox-caption">{image.alt}</span>
              <a
                href={image.src}
                target="_blank"
                rel="noreferrer"
                className="neo-btn neo-lightbox-open-full"
              >
                Open full image ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
