import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, FileText, Moon, Search, Sun, Terminal, X } from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE } from '../data/portfolioData';
import type { ThemeMode } from './Navbar';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  onOpenCaseStudy: (id: string) => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onThemeChange,
  onOpenCaseStudy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const jumpTo = (hash: string) => {
      onClose();
      if (window.location.hash.startsWith('#/case-study/')) {
        window.location.hash = hash.replace('#', '');
        window.setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return [
      ...FLAGSHIP_PROJECTS.map((p) => ({
        id: `project-${p.id}`,
        group: 'CASE STUDIES',
        label: `${p.index} — ${p.name} Case Study`,
        hint: p.stack.slice(0, 3).join(' · '),
        keywords: `${p.name} ${p.role} ${p.stack.join(' ')} case study`,
        run: () => onOpenCaseStudy(p.id),
      })),
      {
        id: 'nav-lab',
        group: 'NAVIGATION',
        label: 'Interactive Engineering Lab',
        hint: 'MatchGuard State Engine · Baganetic A* · DayofGlow AI',
        keywords: 'lab interactive demo state machine a* pathfinder dayofglow',
        run: () => jumpTo('#lab'),
      },
      {
        id: 'nav-credentials',
        group: 'NAVIGATION',
        label: 'Verified Credentials',
        hint: 'MIIT Award · JLPT N3 · GeoAI · KBZPay',
        keywords: 'credentials awards jlpt certificates ledger honors',
        run: () => jumpTo('#credentials'),
      },
      {
        id: 'action-resume',
        group: 'ACTIONS',
        label: 'Download Résumé (PDF)',
        hint: 'Dec 2026 Verified CV',
        keywords: 'resume cv pdf download',
        run: () => {
          window.open(PROFILE.resumePdf, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'ACTIONS',
        label: copied ? 'Email Copied to Clipboard' : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        keywords: 'email contact copy mail',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'action-theme',
        group: 'APPEARANCE',
        label:
          theme === 'parchment'
            ? 'Switch Theme → Cosmic Midnight'
            : 'Switch Theme → Mineral Parchment',
        hint: theme === 'parchment' ? 'Dark Mode' : 'Light Editorial',
        keywords: 'theme dark light cosmic parchment mode',
        run: () => {
          onThemeChange(theme === 'parchment' ? 'cosmic' : 'parchment');
          onClose();
        },
      },
    ];
  }, [copied, onClose, onOpenCaseStudy, onThemeChange, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIdx]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-[600px] border border-[var(--theater-hairline-strong)] shadow-2xl"
        style={{ backgroundColor: '#0B0920', color: '#F6F3FF' }}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[var(--theater-hairline)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#DCC5FF]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, architecture, résumé, or switch theme..."
            className="w-full bg-transparent font-mono-tech text-[13px] text-white placeholder:text-[#8E86B0] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-7 w-7 items-center justify-center border border-[var(--theater-hairline)] text-[#A49DC4] hover:border-[#DCC5FF] hover:text-white cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Action List */}
        <div className="max-h-[360px] overflow-y-auto divide-y divide-[var(--theater-hairline)]">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono-tech text-[12px] text-[#938BB4]">
              No matching command for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((action, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={action.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={action.run}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? '#19143D' : 'transparent',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[#DCC5FF]">
                      {action.id === 'action-resume' ? (
                        <FileText className="h-3.5 w-3.5" />
                      ) : action.id === 'action-copy-email' ? (
                        copied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )
                      ) : action.id === 'action-theme' ? (
                        theme === 'parchment' ? (
                          <Moon className="h-3.5 w-3.5" />
                        ) : (
                          <Sun className="h-3.5 w-3.5" />
                        )
                      ) : (
                        <Terminal className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-mono-tech text-[12px] font-medium text-white">
                        {action.label}
                      </div>
                      <div className="truncate font-mono-tech text-[10.5px] text-[#938BB4]">
                        {action.group} · {action.hint}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                      active ? 'translate-x-0.5 text-[#DCC5FF]' : 'text-[#5A527A]'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Keybind Legend */}
        <div className="flex items-center justify-between border-t border-[var(--theater-hairline)] bg-[#070516] px-4 py-2.5 font-mono-tech text-[10px] tracking-[0.08em] text-[#8E86B0]">
          <span>↑↓ NAVIGATE · ↵ SELECT · ESC CLOSE</span>
          <span className="text-[#DCC5FF]">KZYH // CMD</span>
        </div>
      </div>
    </div>
  );
}
