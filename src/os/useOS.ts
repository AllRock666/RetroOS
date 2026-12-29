import { useState, useEffect } from 'react';
import { Kernel } from './Kernel';
import type { EventName } from './EventBus';

export function useOSEvent(event: EventName, callback?: (payload: any) => void) {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handler = (payload: any) => {
      setTick(t => t + 1);
      if (callback) callback(payload);
    };

    Kernel.events.on(event, handler);
    return () => {
      Kernel.events.off(event, handler);
    };
  }, [event, callback]);
}

export function useOS() {
  return Kernel;
}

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
