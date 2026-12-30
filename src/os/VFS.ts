import { osEventBus } from './EventBus';

export type FileType = 'file' | 'folder' | 'executable' | 'shortcut';

export interface VFSMetadata {
  name: string;
  extension: string;
  path: string;
  size: number;
  created: number;
  modified: number;
  attributes: {
    hidden: boolean;
    readOnly: boolean;
    system: boolean;
  };
  owner: string;
  icon: string;
  description: string;
}

export interface VFSNode {
  type: FileType;
  metadata: VFSMetadata;
  content?: any; // For files, could be string, buffer, or executable pointer
  children?: { [name: string]: VFSNode }; // For folders
}

class VirtualFileSystem {
  private root: VFSNode;

  constructor() {
    this.root = this.createDefaultRoot();
  }

  private createDefaultRoot(): VFSNode {
    return {
      type: 'folder',
      metadata: this.createMetadata('C:', '', 'C:\\', 'folder'),
      children: {
        'Windows': { type: 'folder', metadata: this.createMetadata('Windows', '', 'C:\\Windows', 'folder'), children: {} },
        'Program Files': { type: 'folder', metadata: this.createMetadata('Program Files', '', 'C:\\Program Files', 'folder'), children: {} },
        'Users': { 
          type: 'folder', 
          metadata: this.createMetadata('Users', '', 'C:\\Users', 'folder'), 
          children: {
            'Niranjan': {
              type: 'folder',
              metadata: this.createMetadata('Niranjan', '', 'C:\\Users\\Niranjan', 'folder'),
              children: {
                'Desktop': { type: 'folder', metadata: this.createMetadata('Desktop', '', 'C:\\Users\\Niranjan\\Desktop', 'folder'), children: {} },
                'Documents': { type: 'folder', metadata: this.createMetadata('Documents', '', 'C:\\Users\\Niranjan\\Documents', 'folder'), children: {} },
                'Downloads': { type: 'folder', metadata: this.createMetadata('Downloads', '', 'C:\\Users\\Niranjan\\Downloads', 'folder'), children: {} },
              }
            }
          } 
        },
        'Projects': { type: 'folder', metadata: this.createMetadata('Projects', '', 'C:\\Projects', 'folder'), children: {} },
        'SECRET': {
          type: 'folder', metadata: { ...this.createMetadata('SECRET', '', 'C:\\SECRET', 'folder'), attributes: { hidden: true, readOnly: false, system: false } },
          children: {}
        },
        'SYSTEM': {
          type: 'folder', metadata: { ...this.createMetadata('SYSTEM', '', 'C:\\SYSTEM', 'folder'), attributes: { hidden: true, readOnly: true, system: true } },
          children: {}
        }
      }
    };
  }

  private createMetadata(name: string, ext: string, path: string, type: FileType): VFSMetadata {
    return {
      name,
      extension: ext,
      path,
      size: 0,
      created: Date.now(),
      modified: Date.now(),
      attributes: { hidden: false, readOnly: false, system: false },
      owner: 'SYSTEM',
      icon: type === 'folder' ? 'folder_icon' : 'file_icon',
      description: `${type} object`
    };
  }

  // Resolves a path like 'C:\Users\Desktop' to the node
  public getNode(path: string): VFSNode | null {
    if (path === 'C:\\' || path === 'C:') return this.root;
    
    // Normalize path separators and remove 'C:\' prefix
    const parts = path.replace(/^[a-zA-Z]:\\?/, '').replace(/\\/g, '/').split('/').filter(p => p);
    
    let current = this.root;
    for (const part of parts) {
      if (current.type !== 'folder' || !current.children || !current.children[part]) {
        return null;
      }
      current = current.children[part];
    }
    return current;
  }

  public readDir(path: string): VFSNode[] {
    const node = this.getNode(path);
    if (!node || node.type !== 'folder' || !node.children) {
      throw new Error(`Directory not found: ${path}`);
    }
    return Object.values(node.children);
  }

  public readFile(path: string): any {
    const node = this.getNode(path);
    if (!node || node.type === 'folder') {
      throw new Error(`File not found or is a directory: ${path}`);
    }
    return node.content;
  }
  
  public writeFile(path: string, content: any, metadataUpdates?: Partial<VFSMetadata>): void {
    // Basic implementation - needs robust parsing of parent directory
    const parts = path.replace(/^[a-zA-Z]:\\?/, '').replace(/\\/g, '/').split('/').filter(p => p);
    const fileName = parts.pop();
    if (!fileName) throw new Error("Invalid file path");
    
    let parentPath = 'C:\\' + parts.join('\\');
    if (parts.length === 0) parentPath = 'C:\\';
    
    const parent = this.getNode(parentPath);
    if (!parent || parent.type !== 'folder' || !parent.children) {
      throw new Error(`Parent directory not found: ${parentPath}`);
    }

    const extMatch = fileName.match(/\.([a-zA-Z0-9]+)$/);
    const ext = extMatch ? extMatch[1] : '';
    const isShortcut = typeof content === 'string' && content.startsWith('shortcut:');
    const resolvedType: FileType = isShortcut
      ? 'shortcut'
      : ext.toLowerCase() === 'exe'
      ? 'executable'
      : 'file';

    if (parent.children[fileName]) {
      // Update existing
      parent.children[fileName].type = resolvedType;
      parent.children[fileName].content = content;
      parent.children[fileName].metadata.extension = ext;
      parent.children[fileName].metadata.modified = Date.now();
      if (metadataUpdates) {
        parent.children[fileName].metadata = { ...parent.children[fileName].metadata, ...metadataUpdates };
      }
    } else {
      // Create new
      parent.children[fileName] = {
        type: resolvedType,
        metadata: {
          ...this.createMetadata(fileName, ext, path, resolvedType),
          ...metadataUpdates
        },
        content
      };
    }
  }

  public makeDir(path: string): void {
    const parts = path.replace(/^[a-zA-Z]:\\?/, '').replace(/\\/g, '/').split('/').filter(p => p);
    const dirName = parts.pop();
    if (!dirName) return;
    
    let parentPath = 'C:\\' + parts.join('\\');
    if (parts.length === 0) parentPath = 'C:\\';
    
    const parent = this.getNode(parentPath);
    if (!parent || parent.type !== 'folder' || !parent.children) {
      throw new Error(`Parent directory not found: ${parentPath}`);
    }

    if (!parent.children[dirName]) {
      parent.children[dirName] = {
        type: 'folder',
        metadata: this.createMetadata(dirName, '', path, 'folder'),
        children: {}
      };
    }
  }

  public deleteNode(path: string): void {
    const parts = path.replace(/^[a-zA-Z]:\\?/, '').replace(/\\/g, '/').split('/').filter(p => p);
    const fileName = parts.pop();
    if (!fileName) throw new Error("Cannot delete root");
    
    let parentPath = 'C:\\' + parts.join('\\');
    if (parts.length === 0) parentPath = 'C:\\';
    
    const parent = this.getNode(parentPath);
    if (parent && parent.children && parent.children[fileName]) {
      delete parent.children[fileName];
    }
  }

  public exportState(): VFSNode {
    return this.root;
  }

  public importState(state: VFSNode): void {
    if (state && state.type === 'folder' && state.metadata && state.metadata.name === 'C:') {
      this.root = state;
    }
  }

  public saveFile(path: string, content: any): boolean {
    this.writeFile(path, content, { owner: 'USER' });
    osEventBus.emit('VFS_CHANGED', { path });
    return true;
  }
}

export const osVFS = new VirtualFileSystem();
