import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { FlagshipProject } from '../data/portfolioData';
import { BaganAStarLab } from './BaganAStarLab';

interface ProjectDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} technical case study`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-[680px] flex-col border-l border-[var(--hairline-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-2xl">
        {/* Sticky Drawer Header */}
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4 sm:px-8">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              {project.index} // CASE STUDY &amp; ARCHITECTURE
            </div>
            <h3 className="m-0 mt-0.5 font-display text-[24px] font-semibold text-[var(--ink-primary)]">
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            aria-label="Close case study drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Technical Breakdown */}
        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-7 sm:px-8">
          {/* Role + Verification */}
          <div>
            <p className="m-0 font-mono-tech text-[12px] text-[var(--ink-muted)]">
              {project.role} · {project.year}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)]">
              <span className="h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
              <span>{project.verificationBadge}</span>
            </div>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
              {project.summary}
            </p>
          </div>

          {/* Architecture Specs Table */}
          <div>
            <h4 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Architecture Summary
            </h4>
            <dl className="m-0 border-t border-[var(--hairline)]">
              {project.architectureSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 border-b border-[var(--hairline)] py-3 sm:grid-cols-[140px_1fr] sm:gap-4"
                >
                  <dt className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="m-0 text-[14px] font-medium text-[var(--ink-primary)]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Deep Insights or Embedded Baganetic A* Engine */}
          {project.mediaType === 'bagan-lab' ? (
            <div>
              <h4 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Interactive A* Shortest-Path Lab
              </h4>
              <BaganAStarLab />
            </div>
          ) : (
            <div>
              <h4 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {project.secondaryTabLabel}
              </h4>
              <div
                className="divide-y divide-[var(--theater-hairline)] border border-[var(--theater-hairline)] p-5"
                style={{ backgroundColor: 'var(--theater-bg)', color: 'var(--theater-ink)' }}
              >
                {project.secondaryInsights.map((item) => (
                  <div key={item.code} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--theater-lavender)]">
                      {item.code}
                    </div>
                    <div className="mt-1 font-display text-[17px] font-medium text-white">
                      {item.title}
                    </div>
                    <p className="mt-1 m-0 text-[13.5px] leading-[1.6] text-[var(--theater-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Engineering Proof Points */}
          <div>
            <h4 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Verified Outcomes
            </h4>
            <ul className="m-0 space-y-2.5 pl-4 text-[14.5px] leading-[1.65] text-[var(--ink-secondary)]">
              {project.engineeringProof.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Complete Stack */}
          <div>
            <h4 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Full Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-[var(--hairline)] bg-[var(--bg-elevated)] px-6 py-4 sm:px-8">
          <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
            {project.headlineMetric} · {project.headlineMetricLabel}
          </div>
          <a
            href={project.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[var(--ink-primary)] bg-[var(--btn-primary-bg)] px-5 py-2 font-mono-tech text-[11.5px] font-medium tracking-[0.1em] text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
          >
            <span>{project.linkLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
