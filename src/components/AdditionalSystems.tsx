import { ArrowUpRight } from 'lucide-react';
import { ADDITIONAL_SYSTEMS } from '../data/portfolioData';

export function AdditionalSystems() {
  return (
    <section id="systems" className="scroll-mt-20 border-b border-[var(--hairline)]">
      <div className="arch-shell">
        <div className="grid grid-cols-1 gap-4 border-b border-[var(--hairline)] px-5 py-10 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-12">
          <div className="lg:col-span-7">
            <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              02 // ADDITIONAL ENGINEERING SYSTEMS
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] text-[var(--ink-primary)]">
              Geospatial, analytics &amp; transactional builds
            </h2>
          </div>
          <p className="m-0 font-mono-tech text-[11.5px] leading-[1.6] text-[var(--ink-muted)] lg:col-span-5 lg:text-right">
            PRACTICAL PRODUCTION-STYLE SYSTEMS BEYOND THE FIVE FLAGSHIPS
          </p>
        </div>

        {/* Crisp Architectural Swiss Rows (No Rounded Cards) */}
        <div className="divide-y divide-[var(--hairline)]">
          {ADDITIONAL_SYSTEMS.map((sys) => (
            <article
              key={sys.id}
              className="group grid grid-cols-1 gap-4 px-5 py-7 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-14"
            >
              <div className="lg:col-span-2">
                <span className="font-mono-tech text-[11.5px] font-semibold tracking-[0.12em] text-[var(--accent)]">
                  {sys.code}
                </span>
                <div className="mt-1 font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  {sys.category}
                </div>
              </div>

              <div className="lg:col-span-3">
                <h3 className="font-display text-[22px] font-semibold leading-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {sys.name}
                </h3>
              </div>

              <div className="lg:col-span-5">
                <p className="m-0 text-[14.5px] leading-[1.62] text-[var(--ink-secondary)]">
                  {sys.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {sys.stack.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] tracking-[0.04em] text-[var(--ink-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex lg:col-span-2 lg:justify-end">
                <a
                  href={sys.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[var(--hairline-strong)] px-4 py-2 font-mono-tech text-[11px] tracking-[0.1em] text-[var(--ink-primary)] transition-all duration-200 group-hover:border-[var(--ink-primary)] group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--bg-canvas)]"
                >
                  <span>SOURCE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
