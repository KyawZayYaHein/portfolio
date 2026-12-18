import { useState } from 'react';
import { Menu, X, Command } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PROFILE } from '../data/portfolioData';

export type ThemeMode = 'parchment' | 'cosmic';

interface NavbarProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  onOpenPalette: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { href: '#work', label: 'WORK', id: 'work' },
  { href: '#systems', label: 'SYSTEMS', id: 'systems' },
  { href: '#index', label: 'INDEX', id: 'index' },
  { href: '#contact', label: 'CONTACT', id: 'contact' },
];

export function Navbar({
  theme,
  onThemeChange,
  onOpenPalette,
  activeSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--hairline)] backdrop-blur-md transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-nav)' }}
    >
      <div className="arch-shell flex items-stretch justify-between">
        {/* Brand Identity Cell */}
        <a
          href="#top"
          className="group flex items-center gap-3 px-4 py-3 sm:px-6 lg:border-r lg:border-[var(--hairline)] lg:pr-8"
          aria-label="Kyaw Zay Ya Hein — Return to top"
        >
          <span className="hidden sm:inline-flex items-center">
            <BrandMark
              variant="compact"
              className="h-[26px] w-[44px] transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="inline-flex items-center sm:hidden">
            <BrandMark variant="micro" className="h-[24px] w-[32px]" />
          </span>
          <span className="font-display text-[15px] font-bold tracking-[0.03em] text-[var(--ink-primary)] sm:text-[16px]">
            KYAW ZAY YA HEIN
          </span>
        </a>

        {/* Architectural Coordinates Cell (Desktop) */}
        <div className="hidden xl:flex items-center px-6 font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ink-muted)]">
          {PROFILE.coordinates}
        </div>

        {/* Navigation & Controls Cell */}
        <div className="flex items-center gap-2 px-4 py-2.5 sm:gap-4 sm:px-6">
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 mr-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`font-mono-tech text-[11.5px] tracking-[0.12em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--accent)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* ⌘K Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex h-9 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-2.5 font-mono-tech text-[11px] tracking-[0.06em] text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            aria-label="Open command palette"
            title="Command Palette (Ctrl+K or ⌘K)"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          {/* Segmented [ PARCHMENT | COSMIC ] Switcher */}
          <div
            className="hidden sm:inline-flex h-9 items-stretch border border-[var(--hairline-strong)] p-[2px]"
            role="group"
            aria-label="Theme mode"
          >
            <button
              type="button"
              onClick={() => onThemeChange('parchment')}
              aria-pressed={theme === 'parchment'}
              className={`px-2.5 font-mono-tech text-[10.5px] tracking-[0.1em] transition-all duration-200 cursor-pointer ${
                theme === 'parchment'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              PARCHMENT
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('cosmic')}
              aria-pressed={theme === 'cosmic'}
              className={`px-2.5 font-mono-tech text-[10.5px] tracking-[0.1em] transition-all duration-200 cursor-pointer ${
                theme === 'cosmic'
                  ? 'bg-[#7447c8] text-white font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              COSMIC
            </button>
          </div>

          {/* Mobile Drawer Toggle (44x44 touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-primary)] md:hidden cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Architectural Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--hairline)] bg-[var(--bg-canvas)] px-5 py-5 md:hidden">
          <div className="mb-4 font-mono-tech text-[11px] tracking-[0.1em] text-[var(--ink-muted)]">
            {PROFILE.coordinates}
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col border-t border-[var(--hairline)]">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-[var(--hairline)] py-3.5 font-mono-tech text-[13px] tracking-[0.12em] text-[var(--ink-primary)]"
              >
                <span>{item.label}</span>
                <span className="text-[11px] text-[var(--ink-muted)]">0{idx + 1}</span>
              </a>
            ))}
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between border-b border-[var(--hairline)] py-3.5 font-mono-tech text-[13px] tracking-[0.12em] text-[var(--accent)]"
            >
              <span>RÉSUMÉ (PDF)</span>
              <span>↗</span>
            </a>
          </nav>

          {/* Mobile Theme Toggle */}
          <div className="mt-4 grid grid-cols-2 border border-[var(--hairline-strong)] p-1">
            <button
              type="button"
              onClick={() => onThemeChange('parchment')}
              className={`min-h-[40px] font-mono-tech text-[11px] tracking-[0.1em] ${
                theme === 'parchment'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              PARCHMENT
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('cosmic')}
              className={`min-h-[40px] font-mono-tech text-[11px] tracking-[0.1em] ${
                theme === 'cosmic'
                  ? 'bg-[#7447c8] text-white font-semibold'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              COSMIC
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
