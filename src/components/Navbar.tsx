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
  { href: '#work', label: 'Work', id: 'work' },
  { href: '#lab', label: 'Interactive Lab', id: 'lab' },
  { href: '#credentials', label: 'Credentials', id: 'credentials' },
  { href: '#contact', label: 'Contact', id: 'contact' },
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
      <div className="arch-shell flex items-center justify-between px-4 py-3 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Identity */}
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Kyaw Zay Ya Hein — Return to top"
        >
          <span className="hidden sm:inline-flex items-center">
            <BrandMark
              variant="compact"
              className="h-[25px] w-[42px] transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="inline-flex items-center sm:hidden">
            <BrandMark variant="micro" className="h-[24px] w-[32px]" />
          </span>
          <span className="font-display text-[15px] font-bold tracking-[0.02em] text-[var(--ink-primary)] sm:text-[16px]">
            Kyaw Zay Ya Hein
          </span>
        </a>

        {/* Zone 2: Calm Plain-English Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-body text-[14px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Utility Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex h-9 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-2.5 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--ink-primary)] cursor-pointer"
            aria-label="Open command palette"
            title="Quick jump (Ctrl+K or ⌘K)"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <div
            className="hidden sm:inline-flex h-9 items-stretch border border-[var(--hairline-strong)] p-[2px]"
            role="group"
            aria-label="Theme mode"
          >
            <button
              type="button"
              onClick={() => onThemeChange('parchment')}
              aria-pressed={theme === 'parchment'}
              className={`px-2.5 font-mono-tech text-[10.5px] tracking-[0.08em] transition-all duration-200 cursor-pointer ${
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
              className={`px-2.5 font-mono-tech text-[10.5px] tracking-[0.08em] transition-all duration-200 cursor-pointer ${
                theme === 'cosmic'
                  ? 'bg-[#7447c8] text-white font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              COSMIC
            </button>
          </div>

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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--hairline)] bg-[var(--bg-canvas)] px-5 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col border-t border-[var(--hairline)]">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-[var(--hairline)] py-3.5 text-[15px] font-semibold text-[var(--ink-primary)]"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">0{idx + 1}</span>
              </a>
            ))}
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between border-b border-[var(--hairline)] py-3.5 text-[15px] font-semibold text-[var(--accent)]"
            >
              <span>Download Résumé (PDF)</span>
              <span>↗</span>
            </a>
          </nav>

          <div className="mt-4 grid grid-cols-2 border border-[var(--hairline-strong)] p-1">
            <button
              type="button"
              onClick={() => onThemeChange('parchment')}
              className={`min-h-[42px] font-mono-tech text-[11px] tracking-[0.08em] ${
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
              className={`min-h-[42px] font-mono-tech text-[11px] tracking-[0.08em] ${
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
