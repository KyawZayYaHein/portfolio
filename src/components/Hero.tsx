import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ThemeMode } from './Navbar';

interface HeroProps {
  theme: ThemeMode;
}

export function Hero({ theme }: HeroProps) {
  return (
    <section id="top" className="relative border-b border-[var(--hairline)]">
      {/* Subtle architectural orbital hairline behind Cosmic hero */}
      {theme === 'cosmic' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
        >
          <div
            className="absolute -left-24 top-8 h-[440px] w-[440px] rounded-full blur-[120px]"
            style={{ background: 'rgba(116, 71, 200, 0.22)' }}
          />
          <div
            className="absolute right-[12%] top-[18%] h-[360px] w-[360px] rounded-full blur-[110px]"
            style={{ background: 'rgba(165, 180, 252, 0.12)' }}
          />
        </div>
      )}

      <div className="arch-shell relative grid grid-cols-1 lg:grid-cols-[1.62fr_1fr]">
        {/* Left 62% — Monumental Editorial Typography */}
        <div className="flex flex-col justify-center px-5 py-10 sm:px-10 sm:py-12 lg:border-r lg:border-[var(--hairline)] lg:px-14 lg:py-12 xl:py-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] sm:text-[12px]"
          >
            <span className="text-[var(--accent)] font-semibold">00 //</span>
            <span>SOFTWARE ENGINEER &amp; PRODUCT ARCHITECT</span>
            <span aria-hidden="true">—</span>
            <span>C# · .NET 10 · FULL-STACK</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.4rem,5.1vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[var(--ink-primary)]"
          >
            Engineering software with{' '}
            <em className="font-medium italic text-[var(--accent)]">
              architectural precision.
            </em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-[54ch] text-[16px] leading-[1.68] text-[var(--ink-secondary)] sm:text-[17px]"
          >
            Designing resilient C# / .NET 10 backends, deterministic state machines,
            offline-first Flutter apps, and token-driven interfaces from Mandalay.
            Final-year CSE engineer at MIIT{' '}
            <span className="font-mono-tech text-[13px] text-[var(--ink-muted)]">
              (Expected 2027 · GPA 3.28)
            </span>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7"
          >
            <a
              href="#work"
              className="btn-arch-primary group inline-flex min-h-[48px] items-center gap-3 border border-[var(--ink-primary)] bg-[var(--btn-primary-bg)] px-6 py-3 font-mono-tech text-[12px] font-medium tracking-[0.12em] text-[var(--btn-primary-fg)] transition-all duration-200 hover:bg-[var(--btn-primary-hover)]"
            >
              <span>EXPLORE SYSTEMS</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 border-b border-[var(--hairline-strong)] pb-1 font-mono-tech text-[12px] tracking-[0.11em] text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>DOWNLOAD RÉSUMÉ (PDF)</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Compact Proof Telemetry Strip (Replaces Generic 4-Box Stat Bar) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--hairline)] pt-5 sm:grid-cols-4"
          >
            <div>
              <div className="font-display text-[22px] font-semibold text-[var(--ink-primary)]">
                185
              </div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                Automated Tests Pass
              </div>
            </div>
            <div>
              <div className="font-display text-[22px] font-semibold text-[var(--ink-primary)]">
                Grade A
              </div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                Top Cohort Web Project
              </div>
            </div>
            <div>
              <div className="font-display text-[22px] font-semibold text-[var(--ink-primary)]">
                50+
              </div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                Figma System Screens
              </div>
            </div>
            <div>
              <div className="font-display text-[22px] font-semibold text-[var(--ink-primary)]">
                97th %
              </div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                JLPT N3 · 60/60 Listen
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right 38% — Registration-Crosshair Editorial Portrait Plate */}
        <div className="flex items-center justify-center border-t border-[var(--hairline)] px-6 py-9 sm:px-10 lg:border-t-0 lg:px-10 lg:py-10">
          <motion.figure
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="crosshair-frame m-0 w-full max-w-[360px]"
          >
            <span className="crosshair-mark crosshair-tl" aria-hidden="true" />
            <span className="crosshair-mark crosshair-tr" aria-hidden="true" />
            <span className="crosshair-mark crosshair-bl" aria-hidden="true" />
            <span className="crosshair-mark crosshair-br" aria-hidden="true" />

            <div className="border border-[var(--hairline-strong)] bg-[var(--bg-surface)]">
              <div className="relative aspect-[4/4.15] w-full overflow-hidden">
                <img
                  src={PROFILE.portrait}
                  alt="Kyaw Zay Ya Hein — Software Engineer & Product Architect"
                  width={390}
                  height={424}
                  className="h-full w-full object-cover object-top transition-all duration-500"
                  style={{ filter: 'var(--portrait-filter)' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{ background: 'var(--portrait-vignette)' }}
                />
                {/* Subtle orbital geometry rim line in Cosmic theme */}
                {theme === 'cosmic' && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 440"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                    fill="none"
                  >
                    <ellipse
                      cx="210"
                      cy="240"
                      rx="225"
                      ry="82"
                      transform="rotate(-22 210 240)"
                      stroke="#DCC5FF"
                      strokeWidth="1"
                    />
                  </svg>
                )}
              </div>

              <figcaption className="flex items-center justify-between gap-2 border-t border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 font-mono-tech text-[10px] tracking-[0.06em] text-[var(--ink-secondary)] whitespace-nowrap">
                <span className="truncate">{PROFILE.captionPlate}</span>
                <span className="shrink-0 text-[var(--accent)]">FIG.01</span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
