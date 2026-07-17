import { useState, useEffect } from 'react';
import { Kernel } from './Kernel';
import type { EventName } from './EventBus';

// A generic hook to subscribe to OS events and force a re-render
export function useOSEvent(event: EventName, callback?: (payload: any) => void) {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handler = (payload: any) => {
      setTick(t => t + 1); // Force re-render
      if (callback) callback(payload);
    };

    Kernel.events.on(event, handler);
    return () => {
      Kernel.events.off(event, handler);
    };
  }, [event, callback]);
}

// Hook to access the kernel API easily from any component
export function useOS() {
  return Kernel;
}

// Hook specifically for tracking all open windows
export function useWindows() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handler = () => setTick(t => t + 1);
    Kernel.events.on('WINDOW_OPENED', handler);
    Kernel.events.on('WINDOW_CLOSED', handler);
    Kernel.events.on('WINDOW_FOCUSED', handler);
    
    return () => {
      Kernel.events.off('WINDOW_OPENED', handler);
      Kernel.events.off('WINDOW_CLOSED', handler);
      Kernel.events.off('WINDOW_FOCUSED', handler);
    };
  }, []);

  return Kernel.windows.getAllWindows();
}

// Hook specifically for the media player state
export function useMedia() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handler = () => setTick(t => t + 1);
    Kernel.events.on('MEDIA_PLAY', handler);
    Kernel.events.on('MEDIA_PAUSE', handler);
    Kernel.events.on('MEDIA_TIME_UPDATE', handler);
    Kernel.events.on('MEDIA_TRACK_CHANGED', handler);
    Kernel.events.on('MEDIA_QUEUE_CHANGED', handler);
    Kernel.events.on('MEDIA_SETTINGS_CHANGED', handler);
    
    return () => {
      Kernel.events.off('MEDIA_PLAY', handler);
      Kernel.events.off('MEDIA_PAUSE', handler);
      Kernel.events.off('MEDIA_TIME_UPDATE', handler);
      Kernel.events.off('MEDIA_TRACK_CHANGED', handler);
      Kernel.events.off('MEDIA_QUEUE_CHANGED', handler);
      Kernel.events.off('MEDIA_SETTINGS_CHANGED', handler);
    };
  }, []);

  return Kernel.media;
}

// Hook specifically for tracking running processes
export function useProcesses() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handler = () => setTick(t => t + 1);
    Kernel.events.on('PROCESS_STARTED', handler);
    Kernel.events.on('PROCESS_TERMINATED', handler);
    
    return () => {
      Kernel.events.off('PROCESS_STARTED', handler);
      Kernel.events.off('PROCESS_TERMINATED', handler);
    };
  }, []);

  return Kernel.processes.getAllProcesses();
}
