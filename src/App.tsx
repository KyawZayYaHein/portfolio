import { useCallback, useEffect, useState } from 'react';
import { Navbar, type ThemeMode } from './components/Navbar';
import { Hero } from './components/Hero';
import { FlagshipWork } from './components/FlagshipWork';
import { InteractiveLab } from './components/InteractiveLab';
import { AdditionalSystems } from './components/AdditionalSystems';
import { CredentialsLedger } from './components/CredentialsLedger';
import { MethodologyAndContact } from './components/MethodologyAndContact';
import { CommandPalette } from './components/CommandPalette';
import { ProjectDrawer } from './components/ProjectDrawer';
import type { FlagshipProject } from './data/portfolioData';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'cosmic' || attr === 'parchment') return attr;
  }
  return 'parchment';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);

  const handleThemeChange = useCallback((next: ThemeMode) => {
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.style.colorScheme = next === 'cosmic' ? 'dark' : 'light';
    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', next === 'cosmic' ? '#060412' : '#E9E5EE');
    }
    try {
      localStorage.setItem('kzyh-theme', next);
    } catch {
      /* ignore storage access restrictions */
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSelectedProject(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ['work', 'lab', 'credentials', 'contact'];
    const onScroll = () => {
      const y = window.scrollY + 200;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        theme={theme}
        onThemeChange={handleThemeChange}
        onOpenPalette={() => setPaletteOpen(true)}
        activeSection={activeSection}
      />

      <main>
        <Hero theme={theme} />
        <FlagshipWork onSelectProject={setSelectedProject} />
        <InteractiveLab />
        <AdditionalSystems />
        <CredentialsLedger />
        <MethodologyAndContact />
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onThemeChange={handleThemeChange}
      />
    </div>
  );
}

export default App;
