import { osAppRegistry } from './ApplicationRegistry';
import { osVFS } from './VFS';
import { osPersistence } from './PersistenceService';
import { projectsData } from '../data/projectsData';

// Import window components
import Explorer from '../windows/Explorer';
import Home from '../windows/Home';
import About from '../windows/About';
import Projects from '../windows/Projects';
import QuickView from '../windows/QuickView';
import Skills from '../windows/Skills';
import Uses from '../windows/Uses';
import Anime from '../windows/Anime';
import Library from '../windows/Library';
import Links from '../windows/Links';
import Terminal from '../components/Terminal/Terminal';
import Contact from '../windows/Contact';
import Changelog from '../windows/Changelog';
import Rants from '../windows/Rants';
import DecryptDemo from '../windows/DecryptDemo';
import Notepad from '../windows/Notepad';

import { seedProjects } from './seedProjects';

const DESKTOP_PATH = 'C:\\Users\\Niranjan\\Desktop';

export function registerSystemApps() {
  // Seed Projects & VFS data first so we can check if Rants has content
  seedProjects();

  let hasRants = false;
  try {
    const rantFiles = osVFS.readDir('C:\\Users\\Niranjan\\Rants');
    hasRants = rantFiles.some((f) => f.type === 'file' && f.metadata.extension === 'txt');
  } catch {
    hasRants = false;
  }

  const apps = [
    { exec: 'QUICKVIEW.EXE', name: 'Quick View', icon: 'executable', desc: 'All-in-One Portfolio View', comp: QuickView, w: 740, h: 540 },
    { exec: 'PROJECTS.EXE', name: 'Projects', icon: 'folder', desc: `Engineering Projects (${projectsData.length} items)`, comp: Projects, w: 780, h: 540 },
    { exec: 'INIT.EXE', name: 'Home', icon: 'executable', desc: 'System Initialization', comp: Home, w: 460, h: 500 },
    { exec: 'ABOUT.TXT', name: 'About', icon: 'text', desc: 'About Niranjan', comp: About, w: 480, h: 520 },
    { exec: 'EXPLORER.EXE', name: 'Windows Explorer', icon: 'folder', desc: 'File Manager', comp: Explorer, w: 620, h: 460 },
    { exec: 'SKILLS.SYS', name: 'Skills', icon: 'executable', desc: 'Technical Skills', comp: Skills, w: 420, h: 380 },
    { exec: 'TERMINAL.EXE', name: 'Terminal', icon: 'executable', desc: 'MS-DOS Prompt', comp: Terminal, w: 580, h: 360 },
    { exec: 'TOY_CIPHER.EXE', name: 'Toy Cipher', icon: 'executable', desc: 'Toy ROT+Base64 Text Cipher', comp: DecryptDemo, w: 580, h: 460 },
    { exec: 'LINKS.HTM', name: 'Links', icon: 'shortcut', desc: 'Web Badges & Hyperlinks', comp: Links, w: 400, h: 460 },
    { exec: 'CONTACT.EXE', name: 'Contact', icon: 'executable', desc: 'Contact & Resume', comp: Contact, w: 400, h: 300 },
    { exec: 'NOTEPAD.EXE', name: 'Notepad', icon: 'text', desc: 'Text Editor (Browser Storage)', comp: Notepad, w: 460, h: 400 },
    { exec: 'CHANGELOG.TXT', name: 'Changelog', icon: 'text', desc: 'System Changelog', comp: Changelog, w: 500, h: 450 },
    { exec: 'USES.CFG', name: 'Uses', icon: 'configuration', desc: 'Uses Config', comp: Uses, w: 400, h: 500 },
    { exec: 'ANIME.DAT', name: 'Anime', icon: 'binary', desc: 'Anime Database', comp: Anime, w: 450, h: 550 },
    { exec: 'LIBRARY.DB', name: 'Library', icon: 'binary', desc: 'Library Database', comp: Library, w: 450, h: 500 },
    ...(hasRants ? [{ exec: 'RANTS.TXT', name: 'Rants', icon: 'text', desc: 'Rants', comp: Rants, w: 500, h: 400 }] : [])
  ];

  // Clear previously seeded shortcuts on Desktop while preserving any visitor-created files
  try {
    const desktopNodes = osVFS.readDir(DESKTOP_PATH);
    for (const node of desktopNodes) {
      const isSeededShortcut =
        node.metadata.owner !== 'USER' &&
        (node.type === 'shortcut' ||
          (typeof node.content === 'string' && node.content.startsWith('shortcut:')));
      if (isSeededShortcut) {
        osVFS.deleteNode(node.metadata.path);
      }
    }
  } catch {
    // Desktop directory empty or missing
  }

  for (const app of apps) {
    osAppRegistry.register({
      executable: app.exec,
      name: app.name,
      icon: app.icon,
      description: app.desc,
      component: app.comp,
      windowDefaults: {
        width: app.w,
        height: app.h,
        title: app.exec.includes('\\')
          ? app.exec
          : app.exec.endsWith('.EXE') || app.exec.endsWith('.DIR')
          ? app.exec
          : `C:\\${app.exec}`
      }
    });

    const shortcutPath = `${DESKTOP_PATH}\\${app.exec}`;
    if (osVFS.getNode(shortcutPath)?.metadata.owner !== 'USER') {
      osVFS.writeFile(shortcutPath, `shortcut:${app.exec}`);
    }
  }

  // Direct shortcut to browse C:\Projects in Explorer
  const projectsFolderShortcut = `${DESKTOP_PATH}\\Projects.fld`;
  if (osVFS.getNode(projectsFolderShortcut)?.metadata.owner !== 'USER') {
    osVFS.writeFile(projectsFolderShortcut, `shortcut:EXPLORER.EXE C:\\Projects`);
  }

  // Persist refreshed seeded files and bump seed version if needed
  if (osPersistence.needsSeedRefresh()) {
    osPersistence.markSeedRefreshed();
  }
}
