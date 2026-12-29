import { osEventBus } from './EventBus';
import { osVFS } from './VFS';
import { osRegistry } from './Registry';
import { osAppRegistry } from './ApplicationRegistry';
import { osIconRegistry } from './IconRegistry';
import { osProcessManager } from './ProcessManager';
import { osWindowManager } from './WindowManager';
import { osPersistence } from './PersistenceService';

class RetroOSKernel {
  public get events() { return osEventBus; }
  public get fs() { return osVFS; }
  public get registry() { return osRegistry; }
  public get apps() { return osAppRegistry; }
  public get icons() { return osIconRegistry; }
  public get processes() { return osProcessManager; }
  public get windows() { return osWindowManager; }
  public get persistence() { return osPersistence; }

  public init() {
    console.log('[Kernel] Initializing RetroOS Kernel...');
    this.events.emit('OS_BOOT_START');
    this.persistence.start();
  }
}

export const Kernel = new RetroOSKernel();
