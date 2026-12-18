import { ArrowUpRight } from 'lucide-react';
import { ADDITIONAL_SYSTEMS } from '../data/portfolioData';

export function AdditionalSystems() {
  return (
    <section id="more-work" className="scroll-mt-20 border-b border-[var(--hairline)]">
      <div className="arch-shell">
        <div className="flex flex-col justify-between gap-2 border-b border-[var(--hairline)] px-5 py-10 sm:px-10 lg:flex-row lg:items-end lg:px-14 lg:py-12">
          <div>
            <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              03 // More Engineering Work
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-semibold leading-[1.1] text-[var(--ink-primary)]">
              Geospatial, analytics &amp; retail systems
            </h2>
          </div>
          <p className="m-0 text-[14.5px] text-[var(--ink-muted)]">
            Additional builds outside the five flagship case studies.
          </p>
        </div>

        <div className="divide-y divide-[var(--hairline)]">
          {ADDITIONAL_SYSTEMS.map((sys) => (
            <article
              key={sys.id}
              className="group grid grid-cols-1 gap-4 px-5 py-6 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-14"
            >
              <div className="lg:col-span-4">
                <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[var(--accent)]">
                  {sys.category}
                </div>
                <h3 className="mt-1 m-0 font-display text-[21px] font-semibold leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {sys.name}
                </h3>
              </div>

              <div className="lg:col-span-6">
                <p className="m-0 text-[14.5px] leading-[1.62] text-[var(--ink-secondary)]">
                  {sys.summary}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  {sys.stack.slice(0, 4).join(' · ')}
                </div>
              </div>

              <div className="flex lg:col-span-2 lg:justify-end">
                <a
                  href={sys.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[var(--hairline-strong)] px-4 py-2 font-mono-tech text-[11px] tracking-[0.1em] text-[var(--ink-primary)] transition-all duration-200 group-hover:border-[var(--ink-primary)] group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--bg-canvas)]"
                >
                  <span>GITHUB</span>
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
