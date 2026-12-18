import { useCallback, useEffect, useState } from 'react';
import { Navbar, type ThemeMode } from './components/Navbar';
import { Hero } from './components/Hero';
import { SystemsTheaterBand } from './components/SystemsTheaterBand';
import { FlagshipWork } from './components/FlagshipWork';
import { AdditionalSystems } from './components/AdditionalSystems';
import { CredentialsLedger } from './components/CredentialsLedger';
import { MethodologyAndContact } from './components/MethodologyAndContact';
import { CommandPalette } from './components/CommandPalette';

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

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Section scroll-spy for active header navigation indicator
  useEffect(() => {
    const sectionIds = ['work', 'systems', 'index', 'contact'];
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
      {/* Fine tactile editorial grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        theme={theme}
        onThemeChange={handleThemeChange}
        onOpenPalette={() => setPaletteOpen(true)}
        activeSection={activeSection}
      />

      <main>
        <Hero theme={theme} />
        <SystemsTheaterBand />
        <FlagshipWork />
        <AdditionalSystems />
        <CredentialsLedger />
        <MethodologyAndContact />
      </main>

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
