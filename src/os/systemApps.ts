import { osAppRegistry } from './ApplicationRegistry';
import { osVFS } from './VFS';

// Import our content components
import Explorer from '../windows/Explorer';
import Home from '../windows/Home';
import About from '../windows/About';
import Skills from '../windows/Skills';
import Guestbook from '../windows/Guestbook';
import Uses from '../windows/Uses';
import Anime from '../windows/Anime';
import Library from '../windows/Library';
import Links from '../windows/Links';
import Blog from '../windows/Blog';
import Terminal from '../components/Terminal/Terminal';
import Contact from '../windows/Contact';
import Changelog from '../windows/Changelog';
import Rants from '../windows/Rants';
import DecryptDemo from '../windows/DecryptDemo';
import Notepad from '../windows/Notepad';
import MediaApp from '../windows/MediaApp';
import MusicFavorites from '../windows/MusicFavorites';

import { seedProjects } from './seedProjects';

export function registerSystemApps() {
  const apps = [
    { exec: 'NOTEPAD.EXE', name: 'Notepad', icon: 'text', desc: 'Text Editor', comp: Notepad, w: 450, h: 400 },
    { exec: 'EXPLORER.EXE', name: 'Windows Explorer', icon: 'folder', desc: 'File Manager', comp: Explorer, w: 600, h: 450 },
    { exec: 'INIT.EXE', name: 'Home', icon: 'executable', desc: 'System Initialization', comp: Home, w: 400, h: 400 },
    { exec: 'ABOUT.TXT', name: 'About', icon: 'text', desc: 'About Me', comp: About, w: 450, h: 500 },
    { exec: 'SKILLS.SYS', name: 'Skills', icon: 'executable', desc: 'Technical Skills', comp: Skills, w: 350, h: 450 },
    { exec: 'TERMINAL.EXE', name: 'Terminal', icon: 'executable', desc: 'MS-DOS Prompt', comp: Terminal, w: 550, h: 350 },
    { exec: 'GUESTBOOK.LOG', name: 'Guestbook', icon: 'log', desc: 'Guestbook', comp: Guestbook, w: 400, h: 500 },
    { exec: 'USES.CFG', name: 'Uses', icon: 'configuration', desc: 'Uses Config', comp: Uses, w: 400, h: 500 },
    { exec: 'ANIME.DAT', name: 'Anime', icon: 'binary', desc: 'Anime Database', comp: Anime, w: 450, h: 550 },
    { exec: 'LIBRARY.DB', name: 'Library', icon: 'binary', desc: 'Library Database', comp: Library, w: 450, h: 500 },
    { exec: 'LINKS.HTM', name: 'Links', icon: 'shortcut', desc: 'Web Links', comp: Links, w: 350, h: 400 },
    { exec: 'BLOG.EXE', name: 'Blog', icon: 'executable', desc: 'Devlog Reader', comp: Blog, w: 500, h: 450 },
    { exec: 'CONTACT.EXE', name: 'Contact', icon: 'executable', desc: 'Contact Info', comp: Contact, w: 400, h: 300 },
    { exec: 'CHANGELOG.TXT', name: 'Changelog', icon: 'text', desc: 'Changelog', comp: Changelog, w: 500, h: 450 },
    { exec: 'RANTS.TXT', name: 'Rants', icon: 'text', desc: 'Rants', comp: Rants, w: 500, h: 400 },
    { exec: 'DECRYPT.EXE', name: 'Decrypt', icon: 'executable', desc: 'DeCrypt Demo', comp: DecryptDemo, w: 600, h: 450 },
    { exec: 'WINAMP.EXE', name: 'Media Player', icon: 'executable', desc: 'Audio Player', comp: MediaApp, w: 500, h: 400 },
    { exec: 'MUSIC.DAT', name: 'Music Favorites', icon: 'binary', desc: 'Favorite Music', comp: MusicFavorites, w: 400, h: 550 }
  ];

  for (const app of apps) {
    osAppRegistry.register({
      executable: app.exec,
      name: app.name,
      icon: app.icon,
      description: app.desc,
      component: app.comp,
      windowDefaults: { width: app.w, height: app.h, title: app.exec.includes('\\') ? app.exec : (app.exec.endsWith('.EXE') || app.exec.endsWith('.DIR') ? app.exec : `C:\\${app.exec}`) }
    });
    
    // Seed VFS desktop
    if (app.exec === 'PROJECTS.DIR') {
      osVFS.writeFile(`C:\\Users\\Niranjan\\Desktop\\Projects`, `shortcut:EXPLORER.EXE C:\\Projects`);
    } else {
      osVFS.writeFile(`C:\\Users\\Niranjan\\Desktop\\${app.exec.split('\\').pop()}`, `shortcut:${app.exec}`);
    }
  }

  // Seed Projects
  seedProjects();
}
