export type RegistryValue = string | number | boolean;

export interface RegistryKey {
  values: { [name: string]: RegistryValue };
  subkeys: { [name: string]: RegistryKey };
}

class OSRegistry {
  private root: { [name: string]: RegistryKey } = {
    'HKLM': { values: {}, subkeys: {} },
    'HKCU': { values: {}, subkeys: {} }
  };

  constructor() {
    this.seedDefaultKeys();
  }

  private seedDefaultKeys() {
    this.createKey('HKCU\\Software\\RetroOS\\Desktop');
    this.setValue('HKCU\\Software\\RetroOS\\Desktop', 'Wallpaper', '#008080');

    this.createKey('HKCU\\Software\\RetroOS\\Terminal');
    this.setValue('HKCU\\Software\\RetroOS\\Terminal', 'Background', '#000000');
    this.setValue('HKCU\\Software\\RetroOS\\Terminal', 'Foreground', '#c0c0c0');

    this.createKey('HKLM\\Software\\Classes');
    this.setValue('HKLM\\Software\\Classes', '.txt', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.todo', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.md', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.reg', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.log', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.cfg', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.ini', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.dat', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.htm', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.sys', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.db', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.fld', 'NOTEPAD.EXE');
    this.setValue('HKLM\\Software\\Classes', '.exe', 'AppLauncher');
  }

  private getKeyNode(path: string): RegistryKey | null {
    const parts = path.replace(/\\/g, '/').split('/').filter(p => p);
    if (parts.length === 0) return null;

    const rootName = parts.shift()!;
    if (!this.root[rootName]) return null;

    let current = this.root[rootName];
    for (const part of parts) {
      if (!current.subkeys[part]) return null;
      current = current.subkeys[part];
    }
    return current;
  }

  public createKey(path: string): void {
    const parts = path.replace(/\\/g, '/').split('/').filter(p => p);
    if (parts.length === 0) return;

    const rootName = parts.shift()!;
    if (!this.root[rootName]) throw new Error(`Invalid root key: ${rootName}`);

    let current = this.root[rootName];
    for (const part of parts) {
      if (!current.subkeys[part]) {
        current.subkeys[part] = { values: {}, subkeys: {} };
      }
      current = current.subkeys[part];
    }
  }

  public setValue(path: string, name: string, value: RegistryValue): void {
    const key = this.getKeyNode(path);
    if (!key) throw new Error(`Registry key not found: ${path}`);
    key.values[name] = value;
  }

  public getValue(path: string, name: string): RegistryValue | undefined {
    const key = this.getKeyNode(path);
    if (!key) return undefined;
    if (name in key.values) return key.values[name];
    const lowerName = name.toLowerCase();
    const matchedKey = Object.keys(key.values).find((k) => k.toLowerCase() === lowerName);
    return matchedKey ? key.values[matchedKey] : undefined;
  }

  public getFileAssociation(extension: string): string | undefined {
    const normalized = extension.startsWith('.') ? extension.toLowerCase() : `.${extension.toLowerCase()}`;
    if (!normalized || normalized === '.') return undefined;
    const assoc = this.getValue('HKLM\\Software\\Classes', normalized);
    return typeof assoc === 'string' ? assoc : undefined;
  }

  public getSubkeys(path: string): string[] {
    const key = this.getKeyNode(path);
    if (!key) return [];
    return Object.keys(key.subkeys);
  }

  public exportState(): { [name: string]: RegistryKey } {
    return this.root;
  }

  public importState(state: { [name: string]: RegistryKey }): void {
    if (state && state['HKLM'] && state['HKCU']) {
      this.root = state;
      this.seedDefaultKeys();
    }
  }
}

export const osRegistry = new OSRegistry();
