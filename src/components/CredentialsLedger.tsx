import { useMemo, useState } from 'react';
import { CREDENTIALS_LEDGER } from '../data/portfolioData';

type FilterTab = 'ALL' | 'HONORS' | 'CERTIFICATIONS' | 'COMMUNITY';

const FILTERS: { id: FilterTab; label: string }[] = [
  { id: 'ALL', label: 'All (8)' },
  { id: 'HONORS', label: 'Honors & JLPT' },
  { id: 'CERTIFICATIONS', label: 'Certifications' },
  { id: 'COMMUNITY', label: 'Community' },
];

export function CredentialsLedger() {
  const [filter, setFilter] = useState<FilterTab>('ALL');

  const items = useMemo(() => {
    if (filter === 'ALL') return CREDENTIALS_LEDGER;
    if (filter === 'HONORS') {
      return CREDENTIALS_LEDGER.filter(
        (c) => c.category === 'Honor' || c.category === 'Language'
      );
    }
    if (filter === 'CERTIFICATIONS') {
      return CREDENTIALS_LEDGER.filter((c) => c.category === 'Certification');
    }
    return CREDENTIALS_LEDGER.filter(
      (c) => c.category === 'Hackathon' || c.category === 'Leadership'
    );
  }, [filter]);

  return (
    <section id="credentials" className="scroll-mt-20 border-b border-[var(--hairline)]">
      <div className="arch-shell">
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--hairline)] px-5 py-10 sm:px-10 lg:flex-row lg:items-end lg:px-14 lg:py-14">
          <div>
            <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              04 // Verified Credentials
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.08] text-[var(--ink-primary)]">
              Honors, certifications &amp; leadership
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter credentials"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`min-h-[38px] border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'border-[var(--hairline-strong)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Scannable Ledger */}
        <div className="divide-y divide-[var(--hairline)]">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-3 px-5 py-5 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:px-10 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-14"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--accent)]">{item.date}</span>
                  <span>·</span>
                  <span>{item.category}</span>
                </div>
                <h3 className="mt-1 m-0 font-display text-[18px] font-semibold leading-snug text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <div className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{item.issuer}</div>
              </div>

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start lg:col-span-7">
                <p className="m-0 max-w-[56ch] text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
                {item.highlight && (
                  <span className="shrink-0 self-start border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-[0.08em] text-[var(--accent)]">
                    {item.highlight}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
