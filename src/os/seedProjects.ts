import { osVFS } from './VFS';
import { projectsData } from '../data/projectsData';

const SEEDED_PROJECT_FILES = new Set(['INFO.TXT', 'RUN_DEMO.EXE']);

export function seedProjects() {
  osVFS.makeDir('C:\\Projects');

  const expectedFolderNames = new Set(
    projectsData.map((proj) => proj.name.replace(/[^a-zA-Z0-9- ]/g, '').trim())
  );

  // Remove obsolete seeded project folders (e.g. Dev Atlas) only if they contain no visitor-created files
  try {
    const existingNodes = osVFS.readDir('C:\\Projects');
    for (const node of existingNodes) {
      if (node.type === 'folder' && !expectedFolderNames.has(node.metadata.name)) {
        const children = osVFS.readDir(node.metadata.path);
        const hasVisitorFiles = children.some(
          (child) => child.type === 'folder' || !SEEDED_PROJECT_FILES.has(child.metadata.name)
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

    // Ensure legacy RUN_DEMO.EXE (such as inside C:\Projects\DeCrypt) is removed
    const legacyDemoPath = `${folderPath}\\RUN_DEMO.EXE`;
    if (osVFS.getNode(legacyDemoPath)) {
      osVFS.deleteNode(legacyDemoPath);
    }

    const lines = [
      `Project Name: ${proj.name}`,
      `Category: ${proj.category}`,
      `Status: ${proj.status}`,
      `Difficulty: ${proj.difficulty}`,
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

    if (proj.repo) {
      lines.push('', `GitHub Repo: ${proj.repo}`);
    }

    osVFS.writeFile(`${folderPath}\\INFO.TXT`, lines.join('\n'));
  }

  // Refresh seeded root, SYSTEM, and SECRET files (keeps any visitor-created files elsewhere intact)
  osVFS.writeFile('C:\\SECRET\\dreams.txt', 'Build something people remember.\n\nContribute to open source.\n\nWork on systems software.\n\nPublish research.\n\nNever stop learning.');
  osVFS.writeFile('C:\\SECRET\\unfinished_ideas.md', '# Unfinished Ideas\n- OS in browser\n- Reverse engineered game server\n- Custom TCP stack');
  osVFS.writeFile('C:\\SECRET\\future_projects.todo', '[ ] Write a custom bootloader\n[ ] Build a mechanical keyboard from scratch');
  osVFS.writeFile('C:\\SECRET\\notes_3am.txt', 'Why do pointers in C feel more intuitive than references in C++?');
  osVFS.writeFile('C:\\SECRET\\dont_open.reg', 'Windows Registry Editor Version 5.00\n\n[HKEY_CURRENT_USER\\Software\\RetroOS]\n"DebugMode"=dword:00000001');

  osVFS.writeFile('C:\\TODO.TXT', 'Learn Rust properly\n\nMaster Kubernetes\n\nBuild a compiler\n\nReverse engineer real software\n\nContribute to Linux\n\nRead more philosophy\n\nRead more research papers');
  osVFS.writeFile('C:\\404.TXT', 'The file you\'re looking for\neither never existed\n\nor\n\nyou forgot to commit it.');

  osVFS.writeFile('C:\\SYSTEM\\PHILOSOPHY.TXT', '"Understand systems before abstractions."\n\n"Convenience should never replace curiosity."\n\n"The best programmers read code they didn\'t write."\n\n"Technology changes fast. Fundamentals don\'t."\n\n"Every abstraction leaks eventually."');

  // Seed Rants (moved from server.js into static VFS seed)
  osVFS.makeDir('C:\\Users\\Niranjan\\Rants');
  osVFS.writeFile(
    'C:\\Users\\Niranjan\\Rants\\intro.txt',
    'Welcome to RetroOS!\n\nYou can edit this file or create new ones using Notepad.\nAll edits are saved locally in your browser.'
  );
}
