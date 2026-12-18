import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { DISCIPLINES, PROFILE } from '../data/portfolioData';
import { BrandMark } from './BrandMark';

export function MethodologyAndContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      {/* 04 // Operating Methodology (Sharp Architectural Ruled Strip) */}
      <section aria-label="Engineering discipline" className="border-b border-[var(--hairline)]">
        <div className="arch-shell">
          <div className="grid grid-cols-1 divide-y divide-[var(--hairline)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {DISCIPLINES.map((item) => (
              <div key={item.index} className="p-6 sm:p-10 lg:p-12">
                <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.12em]">
                  <span className="font-semibold text-[var(--accent)]">{item.index} //</span>
                  <span className="text-[var(--ink-muted)]">{item.metric}</span>
                </div>
                <h3 className="mt-5 font-display text-[26px] font-semibold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-3 m-0 text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // Cosmic Midnight Monograph Contact Theater */}
      <section
        id="contact"
        className="scroll-mt-20 theater-grid-bg relative border-b border-[var(--theater-hairline)]"
        style={{
          backgroundColor: 'var(--theater-bg)',
          color: 'var(--theater-ink)',
        }}
      >
        <div className="arch-shell border-[var(--theater-hairline)] px-5 py-16 sm:px-10 lg:px-14 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.16em] text-[var(--theater-lavender)]">
                05 // INITIATE CONVERSATION
              </div>
              <h2 className="mt-4 font-display text-[clamp(2.25rem,4.8vw,4rem)] font-semibold leading-[1.04] text-white">
                Let’s architect software{' '}
                <em className="font-medium italic text-[var(--theater-lavender)]">
                  built to last.
                </em>
              </h2>
              <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.68] text-[var(--theater-secondary)]">
                Open to C# / .NET backend, full-stack, Flutter mobile, and product-engineering
                roles—remote or in-person. Whether you need a verified modular backend, an
                offline-first mobile experience, or a design system taken straight into code,
                reach out directly.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#DCC5FF] bg-[#7447C8] px-6 py-3 font-mono-tech text-[12px] font-medium tracking-[0.1em] text-white transition-all duration-200 hover:bg-[#8658db]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[var(--theater-hairline-strong)] bg-[#120F2B] px-4 py-3 font-mono-tech text-[11.5px] tracking-[0.1em] text-[var(--theater-lavender)] transition-colors hover:border-[#DCC5FF] hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span>COPIED EMAIL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Structured Dossier Links */}
            <div className="lg:col-span-4">
              <div className="border-t border-[var(--theater-hairline)]">
                <div className="flex items-center justify-between border-b border-[var(--theater-hairline)] py-3.5 font-mono-tech text-[11.5px]">
                  <span className="text-[var(--theater-muted)]">LOCATION</span>
                  <span className="text-white">Mandalay, MM · Remote</span>
                </div>
                <div className="flex items-center justify-between border-b border-[var(--theater-hairline)] py-3.5 font-mono-tech text-[11.5px]">
                  <span className="text-[var(--theater-muted)]">EDUCATION</span>
                  <span className="text-white">MIIT Final-Year CSE &apos;27</span>
                </div>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[var(--theater-hairline)] py-3.5 font-mono-tech text-[11.5px] transition-colors hover:text-[var(--theater-lavender)]"
                >
                  <span className="text-[var(--theater-muted)]">GITHUB</span>
                  <span className="inline-flex items-center gap-1.5 text-white group-hover:text-[var(--theater-lavender)]">
                    @KyawZayYaHein
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[var(--theater-hairline)] py-3.5 font-mono-tech text-[11.5px] transition-colors hover:text-[var(--theater-lavender)]"
                >
                  <span className="text-[var(--theater-muted)]">LINKEDIN</span>
                  <span className="inline-flex items-center gap-1.5 text-white group-hover:text-[var(--theater-lavender)]">
                    Kyaw Zay Ya Hein
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[var(--theater-hairline)] py-3.5 font-mono-tech text-[11.5px] transition-colors hover:text-[var(--theater-lavender)]"
                >
                  <span className="text-[var(--theater-muted)]">RÉSUMÉ</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--theater-lavender)]">
                    Download PDF (Dec 2026)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Brand Footer */}
      <footer
        style={{
          backgroundColor: '#060412',
          color: 'var(--theater-muted)',
        }}
      >
        <div className="arch-shell border-[var(--theater-hairline)] flex flex-col items-start justify-between gap-4 px-5 py-7 sm:flex-row sm:items-center sm:px-10 lg:px-14">
          <div className="flex items-center gap-3.5">
            <BrandMark variant="compact" tone="cosmic" className="h-[24px] w-[40px]" />
            <div>
              <div className="font-display text-[15px] italic text-[var(--theater-lavender)]">
                {PROFILE.motto}
              </div>
              <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--theater-muted)]">
                {PROFILE.tagline}
              </div>
            </div>
          </div>

          <div className="font-mono-tech text-[10.5px] tracking-[0.08em] text-[var(--theater-muted)]">
            © 2026 KYAW ZAY YA HEIN · DESIGNED &amp; ENGINEERED IN MANDALAY
          </div>
        </div>
      </footer>
    </>
  );
}
