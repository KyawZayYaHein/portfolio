import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ThemeMode } from './Navbar';

interface HeroProps {
  theme: ThemeMode;
}

const PROOF_METRICS = [
  { value: '185', label: 'Automated tests passing across .NET flagships' },
  { value: 'Grade A', label: 'Top cohort award for MIIT web special project' },
  { value: '50+', label: 'Figma screens & tokens designed for Memoora' },
  { value: 'Top 3%', label: 'JLPT N3 certified (157/180 · 60/60 Listening)' },
];

export function Hero({ theme }: HeroProps) {
  return (
    <section id="top" className="relative border-b border-[var(--hairline)]">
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

      {/* Main Split Hero */}
      <div className="arch-shell relative grid grid-cols-1 lg:grid-cols-[1.58fr_1fr]">
        {/* Left — Focused Editorial Statement */}
        <div className="flex flex-col justify-center px-5 py-12 sm:px-10 sm:py-16 lg:border-r lg:border-[var(--hairline)] lg:px-14 lg:py-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 font-mono-tech text-[11.5px] uppercase tracking-[0.13em] text-[var(--accent)]"
          >
            Software Engineer &amp; UI/UX Designer · Mandalay, Myanmar
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.45rem,5vw,4.3rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--ink-primary)]"
          >
            Engineering software with{' '}
            <em className="font-medium italic text-[var(--accent)]">
              architectural precision.
            </em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-[52ch] text-[16.5px] leading-[1.7] text-[var(--ink-secondary)] sm:text-[17.5px]"
          >
            I design and build C# / .NET 10 backends, full-stack web applications,
            offline-first Flutter apps, and Figma design systems. Final-year CSE
            student at MIIT (Expected 2027 · GPA 3.28), open to remote and in-person roles.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <a
              href="#work"
              className="btn-arch-primary group inline-flex min-h-[48px] items-center gap-3 border border-[var(--ink-primary)] bg-[var(--btn-primary-bg)] px-6 py-3 font-mono-tech text-[12px] font-medium tracking-[0.12em] text-[var(--btn-primary-fg)] transition-all duration-200 hover:bg-[var(--btn-primary-hover)]"
            >
              <span>VIEW SELECTED WORK</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 border-b border-[var(--hairline-strong)] pb-1 font-mono-tech text-[12px] tracking-[0.1em] text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>DOWNLOAD RÉSUMÉ (PDF)</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Right — Editorial Crosshair Portrait Plate */}
        <div className="flex items-center justify-center border-t border-[var(--hairline)] px-6 py-10 sm:px-10 lg:border-t-0 lg:px-12 lg:py-14">
          <motion.figure
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="crosshair-frame m-0 w-full max-w-[350px]"
          >
            <span className="crosshair-mark crosshair-tl" aria-hidden="true" />
            <span className="crosshair-mark crosshair-tr" aria-hidden="true" />
            <span className="crosshair-mark crosshair-bl" aria-hidden="true" />
            <span className="crosshair-mark crosshair-br" aria-hidden="true" />

            <div className="border border-[var(--hairline-strong)] bg-[var(--bg-surface)]">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden">
                <img
                  src={PROFILE.portrait}
                  alt="Kyaw Zay Ya Hein — Software Engineer & UI/UX Designer"
                  width={350}
                  height={368}
                  className="h-full w-full object-cover object-top transition-all duration-500"
                  style={{ filter: 'var(--portrait-filter)' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{ background: 'var(--portrait-vignette)' }}
                />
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

      {/* Calm Scannable Proof Band (Replaces premature dense telemetry widgets) */}
      <div className="border-t border-[var(--hairline)] bg-[var(--bg-surface)]/65">
        <div className="arch-shell grid grid-cols-2 divide-y divide-[var(--hairline)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {PROOF_METRICS.map((item, idx) => (
            <div
              key={item.value}
              className={`px-5 py-5 sm:px-8 lg:px-10 ${
                idx % 2 === 1 ? 'border-l border-[var(--hairline)] lg:border-l-0' : ''
              }`}
            >
              <div className="font-display text-[24px] font-semibold leading-none text-[var(--ink-primary)] sm:text-[26px]">
                {item.value}
              </div>
              <p className="mt-2 m-0 text-[13px] leading-[1.45] text-[var(--ink-muted)]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
