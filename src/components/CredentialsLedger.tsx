import { useMemo, useState } from 'react';
import { CREDENTIALS_LEDGER } from '../data/portfolioData';

type FilterTab = 'ALL' | 'HONORS' | 'CERTIFICATIONS' | 'COMMUNITY';

const FILTERS: { id: FilterTab; label: string }[] = [
  { id: 'ALL', label: 'ALL (08)' },
  { id: 'HONORS', label: 'HONORS & JLPT' },
  { id: 'CERTIFICATIONS', label: 'CERTIFICATIONS' },
  { id: 'COMMUNITY', label: 'COMMUNITY' },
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
    <section id="index" className="scroll-mt-20 border-b border-[var(--hairline)]">
      <div className="arch-shell">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--hairline)] px-5 py-10 sm:px-10 lg:flex-row lg:items-end lg:px-14 lg:py-14">
          <div>
            <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              03 // VERIFIED CREDENTIALS LEDGER
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.3vw,2.75rem)] font-semibold leading-[1.08] text-[var(--ink-primary)]">
              Honors, certifications &amp; leadership
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter credentials ledger"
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
                  className={`min-h-[38px] border px-3 py-1.5 font-mono-tech text-[10.5px] tracking-[0.1em] transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                      : 'border-[var(--hairline-strong)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ledger Column Header (Desktop) */}
        <div className="hidden grid-cols-12 gap-6 border-b border-[var(--hairline)] bg-[var(--bg-surface)]/70 px-14 py-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] lg:grid">
          <div className="col-span-2">DATE / TYPE</div>
          <div className="col-span-4">CREDENTIAL &amp; ISSUER</div>
          <div className="col-span-6">VERIFIED RECORD</div>
        </div>

        {/* Ledger Rows */}
        <div className="divide-y divide-[var(--hairline)]">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-2.5 px-5 py-5 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:px-10 lg:grid-cols-12 lg:items-baseline lg:gap-6 lg:px-14"
            >
              <div className="flex items-center gap-3 lg:col-span-2 lg:block">
                <div className="font-mono-tech text-[11px] font-semibold tracking-[0.1em] text-[var(--ink-primary)]">
                  {item.date}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--accent)] lg:mt-0.5">
                  {item.category}
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="m-0 font-display text-[18px] font-semibold leading-snug text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-1 font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                  {item.issuer}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="m-0 max-w-[58ch] text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                    {item.detail}
                  </p>
                  {item.highlight && (
                    <span className="shrink-0 border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-[0.08em] text-[var(--accent)]">
                      {item.highlight}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
