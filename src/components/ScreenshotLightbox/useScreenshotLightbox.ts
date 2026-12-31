import { useRef, useState } from 'react';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
}

export function useScreenshotLightbox() {
  const [activeImage, setActiveImage] = useState<LightboxImage | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (img: LightboxImage, trigger: HTMLButtonElement | null) => {
    triggerRef.current = trigger;
    setActiveImage(img);
  };

  const closeLightbox = () => {
    setActiveImage(null);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger && trigger.isConnected) {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  return { activeImage, openLightbox, closeLightbox };
}
