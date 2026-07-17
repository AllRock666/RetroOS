export type EventName = 
  | 'OS_BOOT_START'
  | 'OS_BOOT_COMPLETE'
  | 'WINDOW_OPENED'
  | 'WINDOW_CLOSED'
  | 'WINDOW_FOCUSED'
  | 'PROCESS_STARTED'
  | 'PROCESS_TERMINATED'
  | 'FS_FILE_CREATED'
  | 'FS_FILE_DELETED'
  | 'FS_FILE_RENAMED'
  | 'VFS_CHANGED'
  | 'REGISTRY_CHANGED'
  | 'MEDIA_PLAY'
  | 'MEDIA_PAUSE'
  | 'MEDIA_TIME_UPDATE'
  | 'MEDIA_TRACK_CHANGED'
  | 'MEDIA_QUEUE_CHANGED'
  | 'MEDIA_SETTINGS_CHANGED'
  | 'WALLPAPER_CHANGED'
  | 'THEME_CHANGED'
  | 'VOLUME_CHANGED'
  | 'NOTIFICATION_SHOWN';

export type EventCallback = (payload?: any) => void;

class EventBus {
  private listeners: Map<EventName, EventCallback[]> = new Map();

  public on(event: EventName, callback: EventCallback): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  public off(event: EventName, callback: EventCallback): void {
    if (!this.listeners.has(event)) return;
    const callbacks = this.listeners.get(event)!.filter(cb => cb !== callback);
    this.listeners.set(event, callbacks);
  }

  public emit(event: EventName, payload?: any): void {
    if (!this.listeners.has(event)) return;
    this.listeners.get(event)!.forEach(callback => {
      try {
        callback(payload);
      } catch (error) {
        console.error(`Error in EventBus listener for ${event}:`, error);
      }
    });
  }
}

// Export as a singleton
export const osEventBus = new EventBus();
