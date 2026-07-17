import { osEventBus } from './EventBus';

export interface WindowState {
  id: string;
  title: string;
  icon: string;
  executable: string; // The app executable this window belongs to
  pid?: number;       // The PID this window belongs to
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  isFocused: boolean;
  componentProps?: any;
}

class WindowManager {
  private windows: Map<string, WindowState> = new Map();
  private activeZIndex = 100;

  private generateId(): string {
    return 'win_' + Math.random().toString(36).substr(2, 9);
  }

  public open(pid: number, executable: string, title: string, icon: string, defaults?: { width?: number, height?: number }, props?: any): string {
    const id = this.generateId();
    this.activeZIndex++;
    
    // Slight random offset for cascading
    const offset = (this.windows.size * 25) % 200;
    
    const window: WindowState = {
      id,
      title,
      icon,
      executable,
      pid,
      x: 50 + offset,
      y: 50 + offset,
      width: defaults?.width || 600,
      height: defaults?.height || 400,
      zIndex: this.activeZIndex,
      isMinimized: false,
      isMaximized: false,
      isFocused: true,
      componentProps: props
    };

    // Unfocus all others
    this.windows.forEach(w => w.isFocused = false);
    
    this.windows.set(id, window);
    osEventBus.emit('WINDOW_OPENED', window);
    return id;
  }

  public close(id: string): void {
    const window = this.windows.get(id);
    if (!window) return;
    
    this.windows.delete(id);
    osEventBus.emit('WINDOW_CLOSED', id);
    
    // Focus the highest z-index remaining window
    this.focusTopWindow();
  }

  public focus(id: string): void {
    const window = this.windows.get(id);
    if (!window) return;
    
    this.activeZIndex++;
    window.zIndex = this.activeZIndex;
    window.isFocused = true;
    window.isMinimized = false;

    this.windows.forEach((w, key) => {
      if (key !== id) w.isFocused = false;
    });

    osEventBus.emit('WINDOW_FOCUSED', window);
  }

  private focusTopWindow() {
    let topWin: WindowState | null = null;
    this.windows.forEach(w => {
      if (!w.isMinimized && (!topWin || w.zIndex > topWin.zIndex)) {
        topWin = w;
      }
      w.isFocused = false;
    });
    
    if (topWin) {
      (topWin as WindowState).isFocused = true;
      osEventBus.emit('WINDOW_FOCUSED', topWin);
    }
  }

  public minimize(id: string): void {
    const window = this.windows.get(id);
    if (!window) return;
    
    window.isMinimized = true;
    window.isFocused = false;
    this.focusTopWindow();
    // Use an event or just re-emit focused
    osEventBus.emit('WINDOW_FOCUSED', window); // Re-emit so react updates state
  }

  public restore(id: string): void {
    const window = this.windows.get(id);
    if (!window) return;
    
    window.isMinimized = false;
    this.focus(id);
  }

  public toggleMaximize(id: string): void {
    const window = this.windows.get(id);
    if (!window) return;
    
    window.isMaximized = !window.isMaximized;
    this.focus(id);
  }

  public updateBounds(id: string, bounds: Partial<{ x: number, y: number, width: number, height: number }>): void {
    const window = this.windows.get(id);
    if (!window) return;
    
    if (bounds.x !== undefined) window.x = bounds.x;
    if (bounds.y !== undefined) window.y = bounds.y;
    if (bounds.width !== undefined) window.width = bounds.width;
    if (bounds.height !== undefined) window.height = bounds.height;
    
    // Event bus might be too noisy for drag events, React state might need direct updating or throttled events
  }

  public getAllWindows(): WindowState[] {
    return Array.from(this.windows.values());
  }
}

export const osWindowManager = new WindowManager();
