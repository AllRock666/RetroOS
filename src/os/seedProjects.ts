import { osVFS } from './VFS';
import { projectsData } from '../data/projectsData';

const SEEDED_PROJECT_FILES = new Set(['INFO.TXT', 'RUN_DEMO.EXE']);

const LEGACY_INTRO_RANT =
  "Welcome to RetroOS!\n\nYou can edit this file or create new ones using Notepad.\nMake sure you are logged in using the Terminal 'login' command.";

/**
 * Writes a seeded file without deleting or overwriting visitor-created
 * or visitor-edited files (both future `owner === 'USER'` saves and prior
 * edits whose contents differ from known seed defaults).
 */
function writeSeedFile(
  path: string,
  content: string,
  options: { overwriteSystemContent?: boolean; knownLegacyContents?: string[] } = {}
) {
  const existing = osVFS.getNode(path);
  if (!existing) {
    osVFS.writeFile(path, content);
    return;
  }

  if (existing.type === 'folder' || existing.metadata.owner === 'USER') {
    return;
  }

  if (options.overwriteSystemContent) {
    osVFS.writeFile(path, content);
    return;
  }

  const existingText = typeof existing.content === 'string' ? existing.content : '';
  const isKnownSeedText =
    existingText === '' ||
    existingText === content ||
    (options.knownLegacyContents?.includes(existingText) ?? false);

  if (isKnownSeedText) {
    osVFS.writeFile(path, content);
  }
}

export function seedProjects() {
  osVFS.makeDir('C:\\Projects');

  const expectedFolderNames = new Set(
    projectsData.map((proj) => proj.name.replace(/[^a-zA-Z0-9- ]/g, '').trim())
  );

  // Remove obsolete seeded project folders only if they contain no visitor-created or visitor-edited files
  try {
    const existingNodes = osVFS.readDir('C:\\Projects');
    for (const node of existingNodes) {
      if (node.type === 'folder' && !expectedFolderNames.has(node.metadata.name)) {
        const children = osVFS.readDir(node.metadata.path);
        const hasVisitorFiles = children.some(
          (child) =>
            child.type === 'folder' ||
            child.metadata.owner === 'USER' ||
            !SEEDED_PROJECT_FILES.has(child.metadata.name)
        );
        if (!hasVisitorFiles) {
          osVFS.deleteNode(node.metadata.path);
        }
      }
    }
  } catch {
    // Directory just created or empty
  }

  for (const proj of projectsData) {
    const safeName = proj.name.replace(/[^a-zA-Z0-9- ]/g, '').trim();
    const folderPath = `C:\\Projects\\${safeName}`;
    osVFS.makeDir(folderPath);

    // Ensure legacy RUN_DEMO.EXE (not visitor-owned) is removed
    const legacyDemoPath = `${folderPath}\\RUN_DEMO.EXE`;
    const legacyDemoNode = osVFS.getNode(legacyDemoPath);
    if (legacyDemoNode && legacyDemoNode.metadata.owner !== 'USER') {
      osVFS.deleteNode(legacyDemoPath);
    }

    const lines = [
      `Project Name: ${proj.name}`,
      `Category: ${proj.category}`,
      `Status: ${proj.status}`,
      `Language: ${proj.language}`,
      `Tech Stack: ${proj.tech}`,
    ];

    if (proj.year) {
      lines.push(`Year: ${proj.year}`);
    }
    if (proj.publication) {
      lines.push(`Publication: ${proj.publication}`);
    }
    if (proj.note) {
      lines.push(`Note: ${proj.note}`);
    }

    lines.push('', 'Description:', proj.desc);

    if (proj.highlights && proj.highlights.length > 0) {
      lines.push('', 'Highlights:', ...proj.highlights.map((h) => `• ${h}`));
    }

    if (proj.moreDetails && proj.moreDetails.length > 0) {
      lines.push('', 'Engineering Details:', ...proj.moreDetails.map((d) => `• ${d.label}: ${d.text}`));
    }

    if (proj.metrics && proj.metrics.length > 0) {
      lines.push('', 'Key Metrics:', ...proj.metrics.map((m) => `• ${m.value} (${m.label})`));
    }

    if (proj.repo) {
      lines.push('', `GitHub Repo: ${proj.repo}`);
    }

    writeSeedFile(`${folderPath}\\INFO.TXT`, lines.join('\n'), { overwriteSystemContent: true });
  }

  // Refresh seeded root, SYSTEM, SECRET, and Rants files while preserving any visitor edits
  writeSeedFile(
    'C:\\SECRET\\dreams.txt',
    'Build something people remember.\n\nContribute to open source.\n\nWork on systems software.\n\nPublish research.\n\nNever stop learning.'
  );
  writeSeedFile(
    'C:\\SECRET\\unfinished_ideas.md',
    '# Unfinished Ideas\n- OS in browser\n- Reverse engineered game server\n- Custom TCP stack'
  );
  writeSeedFile(
    'C:\\SECRET\\future_projects.todo',
    '[ ] Write a custom bootloader\n[ ] Build a mechanical keyboard from scratch'
  );
  writeSeedFile(
    'C:\\SECRET\\notes_3am.txt',
    'Why do pointers in C feel more intuitive than references in C++?'
  );
  writeSeedFile(
    'C:\\SECRET\\dont_open.reg',
    'Windows Registry Editor Version 5.00\n\n[HKEY_CURRENT_USER\\Software\\RetroOS]\n"DebugMode"=dword:00000001'
  );

  writeSeedFile(
    'C:\\TODO.TXT',
    'Learn Rust properly\n\nMaster Kubernetes\n\nBuild a compiler\n\nReverse engineer real software\n\nContribute to Linux\n\nRead more philosophy\n\nRead more research papers'
  );
  writeSeedFile(
    'C:\\404.TXT',
    "The file you're looking for\neither never existed\n\nor\n\nyou forgot to commit it."
  );

  writeSeedFile(
    'C:\\SYSTEM\\PHILOSOPHY.TXT',
    '"Understand systems before abstractions."\n\n"Convenience should never replace curiosity."\n\n"The best programmers read code they didn\'t write."\n\n"Technology changes fast. Fundamentals don\'t."\n\n"Every abstraction leaks eventually."'
  );

  osVFS.makeDir('C:\\Users\\Niranjan\\Rants');
  writeSeedFile(
    'C:\\Users\\Niranjan\\Rants\\intro.txt',
    'Welcome to RetroOS!\n\nYou can edit this file or create new ones using Notepad.\nAll edits are saved locally in your browser.',
    { knownLegacyContents: [LEGACY_INTRO_RANT] }
  );
}
