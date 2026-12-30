export type IconType = 
  | 'folder'
  | 'executable'
  | 'shortcut'
  | 'text'
  | 'image'
  | 'system'
  | 'registry'
  | 'log'
  | 'markdown'
  | 'configuration'
  | 'binary'
  | 'unknown';

class IconRegistry {
  private iconMap: Map<IconType, string> = new Map();
  private extensionMap: Map<string, IconType> = new Map();

  constructor() {
    this.seedDefaultExtensions();
  }

  private seedDefaultExtensions() {
    this.registerExtension('exe', 'executable');
    this.registerExtension('bat', 'executable');
    this.registerExtension('txt', 'text');
    this.registerExtension('todo', 'text');
    this.registerExtension('log', 'log');
    this.registerExtension('md', 'markdown');
    this.registerExtension('ini', 'configuration');
    this.registerExtension('cfg', 'configuration');
    this.registerExtension('sys', 'system');
    this.registerExtension('dat', 'binary');
    this.registerExtension('db', 'binary');
    this.registerExtension('png', 'image');
    this.registerExtension('bmp', 'image');
    this.registerExtension('url', 'shortcut');
    this.registerExtension('htm', 'shortcut');
    this.registerExtension('fld', 'folder');
    this.registerExtension('reg', 'registry');
  }

  public registerIcon(type: IconType, svgContentOrUrl: string): void {
    this.iconMap.set(type, svgContentOrUrl);
  }

  public registerExtension(ext: string, type: IconType): void {
    this.extensionMap.set(ext.toLowerCase().replace('.', ''), type);
  }

  public getIconForType(type: IconType): string | undefined {
    return this.iconMap.get(type);
  }

  public getIconForExtension(ext: string): string | undefined {
    const type = this.extensionMap.get(ext.toLowerCase().replace('.', '')) || 'unknown';
    return this.getIconForType(type);
  }
}

export const osIconRegistry = new IconRegistry();
