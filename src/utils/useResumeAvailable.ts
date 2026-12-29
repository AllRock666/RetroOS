import { useEffect, useState } from 'react';

const RESUME_URL = '/resume.pdf';

/**
 * Checks whether public/resume.pdf is served as an actual PDF.
 * Works from both / and /os/ with base: '/'.
 */
export function useResumeAvailable(): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(RESUME_URL, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type')?.toLowerCase() || '';
        setAvailable(res.ok && contentType.includes('application/pdf'));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return available;
}

export const RESUME_PDF_PATH = RESUME_URL;
