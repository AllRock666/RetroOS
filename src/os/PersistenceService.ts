import { osVFS } from './VFS';
import { osRegistry } from './Registry';
import { osEventBus } from './EventBus';

class PersistenceService {
  private readonly VFS_KEY = 'retro_os_vfs_v1';
  private readonly REG_KEY = 'retro_os_registry_v1';
  private readonly SEED_VERSION_KEY = 'retro_os_seed_version';
  public static readonly CURRENT_SEED_VERSION = '2026.12.30-v7';

  private autoSaveInterval: ReturnType<typeof setInterval> | null = null;
  private seedRefreshPending = false;

  public start() {
    this.seedRefreshPending = this.needsSeedRefresh();
    this.loadState();

    // Persist immediately when VFS files are saved via Notepad or apps
    osEventBus.on('VFS_CHANGED', () => {
      this.saveState();
    });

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

  public needsSeedRefresh(): boolean {
    return (
      this.seedRefreshPending ||
      localStorage.getItem(this.SEED_VERSION_KEY) !== PersistenceService.CURRENT_SEED_VERSION
    );
  }

  public markSeedRefreshed(): void {
    this.seedRefreshPending = false;
    localStorage.setItem(this.SEED_VERSION_KEY, PersistenceService.CURRENT_SEED_VERSION);
    // Clean up legacy media/auth localStorage entries
    localStorage.removeItem('retroos_media_state');
    localStorage.removeItem('retro_os_auth_token');
    this.saveState();
  }

  public saveState() {
    try {
      const vfsSnapshot = osVFS.exportState();
      const regSnapshot = osRegistry.exportState();

      localStorage.setItem(this.VFS_KEY, JSON.stringify(vfsSnapshot));
      localStorage.setItem(this.REG_KEY, JSON.stringify(regSnapshot));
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
    } catch (e) {
      console.error('[PersistenceService] Failed to load state, starting fresh', e);
    }
  }
}

export const osPersistence = new PersistenceService();
