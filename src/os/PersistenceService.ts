import { osVFS } from './VFS';
import { osRegistry } from './Registry';
import { osMedia } from './MediaService';

class PersistenceService {
  private readonly VFS_KEY = 'retro_os_vfs_v1';
  private readonly REG_KEY = 'retro_os_registry_v1';
  private autoSaveInterval: any = null;

  public start() {
    this.loadState();
    
    // Auto-save every 10 seconds
    this.autoSaveInterval = setInterval(() => {
      this.saveState();
    }, 10000);

    // Save on window unload
    window.addEventListener('beforeunload', () => {
      this.saveState();
    });

    console.log('[PersistenceService] Started');
  }

  public stop() {
    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
    }
  }

  public saveState() {
    try {
      const vfsSnapshot = osVFS.exportState();
      const regSnapshot = osRegistry.exportState();
      
      localStorage.setItem(this.VFS_KEY, JSON.stringify(vfsSnapshot));
      localStorage.setItem(this.REG_KEY, JSON.stringify(regSnapshot));
      osMedia.saveState();
    } catch (e) {
      console.error('[PersistenceService] Failed to save state', e);
    }
  }

  public loadState() {
    try {
      const savedVFS = localStorage.getItem(this.VFS_KEY);
      if (savedVFS) {
        osVFS.importState(JSON.parse(savedVFS));
      }

      const savedReg = localStorage.getItem(this.REG_KEY);
      if (savedReg) {
        const snapshot = JSON.parse(savedReg);
        osRegistry.importState(snapshot);
      }
      
      osMedia.loadState();
    } catch (e) {
      console.error('[PersistenceService] Failed to load state, starting fresh', e);
    }
  }
}

export const osPersistence = new PersistenceService();
