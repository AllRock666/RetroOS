import { osEventBus } from './EventBus';
import { osVFS } from './VFS';
import { osRegistry } from './Registry';
import { osAppRegistry } from './ApplicationRegistry';
import { osIconRegistry } from './IconRegistry';
import { osProcessManager } from './ProcessManager';
import { osWindowManager } from './WindowManager';
import { osPersistence } from './PersistenceService';
import { osAudio } from './AudioService';

import { osMedia } from './MediaService';

class RetroOSKernel {
  public get events() { return osEventBus; }
  public get fs() { return osVFS; }
  public get registry() { return osRegistry; }
  public get apps() { return osAppRegistry; }
  public get icons() { return osIconRegistry; }
  public get processes() { return osProcessManager; }
  public get windows() { return osWindowManager; }
  public get persistence() { return osPersistence; }
  public get audio() { return osAudio; }
  public get media() { return osMedia; }

  public init() {
    console.log('[Kernel] Initializing RetroOS Kernel...');
    this.events.emit('OS_BOOT_START');
    this.persistence.start();
    
    // Subscribe to system events for audio feedback
    this.events.on('WINDOW_OPENED', () => {
      if (this.audio.isEnabled()) this.audio.playClick();
    });
  }
}

export const Kernel = new RetroOSKernel();
