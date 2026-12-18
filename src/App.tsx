import { useCallback, useEffect, useState } from 'react';
import { Navbar, type ThemeMode } from './components/Navbar';
import { Hero } from './components/Hero';
import { FlagshipWork } from './components/FlagshipWork';
import { InteractiveLab } from './components/InteractiveLab';
import { AdditionalSystems } from './components/AdditionalSystems';
import { CredentialsLedger } from './components/CredentialsLedger';
import { MethodologyAndContact } from './components/MethodologyAndContact';
import { CommandPalette } from './components/CommandPalette';
import { CaseStudyPage } from './components/CaseStudyPage';
import { CASE_STUDIES } from './data/caseStudies';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'cosmic' || attr === 'parchment') return attr;
  }
  return 'parchment';
}

function parseCaseStudyFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/case-study\/([a-z0-9-]+)$/i);
  if (match && CASE_STUDIES[match[1]]) {
    return match[1];
  }
  return null;
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [activeStudyId, setActiveStudyId] = useState<string | null>(parseCaseStudyFromHash);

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
      /* ignore storage restrictions */
    }
  }, []);

  // Sync browser hash changes (Back / Forward / direct links)
  useEffect(() => {
    const onHashChange = () => {
      setActiveStudyId(parseCaseStudyFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openCaseStudy = useCallback((id: string) => {
    if (!CASE_STUDIES[id]) return;
    setPaletteOpen(false);
    window.location.hash = `/case-study/${id}`;
    setActiveStudyId(id);
  }, []);

  const backToWork = useCallback(() => {
    const returnTarget = activeStudyId || 'work';
    window.location.hash = 'work';
    setActiveStudyId(null);
    window.setTimeout(() => {
      const el = document.getElementById(returnTarget) || document.getElementById('work');
      if (el) el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
    }, 30);
  }, [activeStudyId]);

  // Global Cmd+K / Ctrl+K shortcut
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

  // Scroll spy on homepage
  useEffect(() => {
    if (activeStudyId) return;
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
  }, [activeStudyId]);

  const activeStudy = activeStudyId ? CASE_STUDIES[activeStudyId] : null;

  return (
    <>
      {activeStudy ? (
        <CaseStudyPage
          study={activeStudy}
          theme={theme}
          onThemeChange={handleThemeChange}
          onBackToWork={backToWork}
          onNavigateStudy={openCaseStudy}
        />
      ) : (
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
            <FlagshipWork onOpenCaseStudy={openCaseStudy} />
            <InteractiveLab />
            <AdditionalSystems />
            <CredentialsLedger />
            <MethodologyAndContact />
          </main>
        </div>
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onThemeChange={handleThemeChange}
        onOpenCaseStudy={openCaseStudy}
      />
    </>
  );
}

export default App;
