import type { VFSNode } from './VFS';
import { osAppRegistry } from './ApplicationRegistry';
import { osProcessManager } from './ProcessManager';
import { osRegistry } from './Registry';

export interface OpenFileResult {
  ok: boolean;
  launched?: string;
  error?: string;
}

/**
 * Resolves the target executable for a VFS file node using case-insensitive
 * extension lookup in HKLM\Software\Classes, falling back to NOTEPAD.EXE
 * for unknown or missing extensions.
 */
export function resolveFileHandler(node: VFSNode): { executable: string; args?: string[]; error?: string } {
  if (node.type === 'folder') {
    return { executable: 'EXPLORER.EXE', args: [node.metadata.path] };
  }

  if (node.type === 'shortcut' || (typeof node.content === 'string' && node.content.startsWith('shortcut:'))) {
    const targetString = String(node.content).replace(/^shortcut:/, '').trim();
    const [executable, ...args] = targetString.split(' ').filter(Boolean);
    if (!executable || !osAppRegistry.get(executable)) {
      return {
        executable: '',
        error: `Shortcut target "${executable || node.metadata.name}" was not found.`
      };
    }
    return { executable, args: args.length > 0 ? args : undefined };
  }

  // Registered executable apps (e.g. ABOUT.TXT, SKILLS.SYS, QUICKVIEW.EXE)
  if (osAppRegistry.get(node.metadata.name)) {
    return { executable: node.metadata.name };
  }

  const rawExt = node.metadata.extension
    ? node.metadata.extension
    : node.metadata.name.includes('.')
    ? node.metadata.name.split('.').pop() || ''
    : '';
  const lowerExt = rawExt ? `.${rawExt.toLowerCase()}` : '';

  if (node.type === 'executable' || lowerExt === '.exe') {
    return {
      executable: '',
      error: `Cannot run "${node.metadata.name}". No executable application is registered for this file.`
    };
  }

  const assoc = lowerExt ? osRegistry.getFileAssociation(lowerExt) : undefined;
  if (assoc && osAppRegistry.get(assoc)) {
    return { executable: assoc, args: [node.metadata.path] };
  }

  // Fallback to text viewer for unknown extensions or extensionless files
  return { executable: 'NOTEPAD.EXE', args: [node.metadata.path] };
}

export function openVFSNode(
  node: VFSNode,
  onNavigateFolder?: (path: string) => void
): OpenFileResult {
  if (node.type === 'folder' && onNavigateFolder) {
    onNavigateFolder(node.metadata.path);
    return { ok: true, launched: 'EXPLORER.EXE' };
  }

  const resolved = resolveFileHandler(node);
  if (resolved.error || !resolved.executable) {
    return { ok: false, error: resolved.error || `Unable to open "${node.metadata.name}".` };
  }

  const pid = osProcessManager.launch(resolved.executable, resolved.args);
  if (!pid) {
    return { ok: false, error: `Failed to launch "${resolved.executable}".` };
  }

  return { ok: true, launched: resolved.executable };
}
