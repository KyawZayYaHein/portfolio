import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers, Eye, Terminal } from 'lucide-react';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolioData';
import { BaganAStarLab } from './BaganAStarLab';

function FlagshipDossier({ project }: { project: FlagshipProject }) {
  const [viewMode, setViewMode] = useState<'visual' | 'architecture'>('visual');

  return (
    <motion.article
      id={project.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="scroll-mt-20 border-b border-[var(--hairline)] last:border-b-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Metadata & Engineering Narrative Column */}
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-[var(--hairline)] lg:p-12">
          <div>
            {/* Index + Year + Verification */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] pb-4">
              <span className="font-mono-tech text-[11.5px] font-semibold tracking-[0.14em] text-[var(--accent)]">
                {project.index} // {project.eyebrow}
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.1em] text-[var(--ink-muted)]">
                {project.year}
              </span>
            </div>

            {/* Title & Role */}
            <h3 className="mt-6 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.08] text-[var(--ink-primary)]">
              {project.name}
            </h3>
            <p className="mt-2 font-mono-tech text-[11.5px] tracking-[0.04em] text-[var(--ink-muted)]">
              {project.role}
            </p>

            {/* Verification Hairline Banner (No Emojis) */}
            <div className="mt-5 inline-flex items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tech text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink-primary)]">
              <span className="h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
              <span>{project.verificationBadge}</span>
            </div>

            {/* Concise Editorial Summary */}
            <p className="mt-5 text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              {project.summary}
            </p>

            {/* Structured Architectural Spec Rows */}
            <dl className="mt-6 border-t border-[var(--hairline)]">
              {project.architectureSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-[108px_1fr] gap-3 border-b border-[var(--hairline)] py-2.5 text-[12.5px]"
                >
                  <dt className="font-mono-tech text-[10.5px] uppercase tracking-[0.09em] text-[var(--ink-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="m-0 font-medium text-[var(--ink-primary)]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Tech Stack + CTA Footer */}
          <div className="mt-7">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[10.5px] tracking-[0.04em] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] pt-5">
              <a
                href={project.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--ink-primary)] bg-[var(--btn-primary-bg)] px-5 py-2.5 font-mono-tech text-[11.5px] font-medium tracking-[0.12em] text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <span>{project.linkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <div className="text-right">
                <div className="font-display text-[20px] font-semibold leading-none text-[var(--accent)]">
                  {project.headlineMetric}
                </div>
                <div className="mt-1 font-mono-tech text-[10px] tracking-[0.06em] text-[var(--ink-muted)]">
                  {project.headlineMetricLabel}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Editorial Media & Interactive Architecture Stage */}
        <div className="flex flex-col justify-between bg-[var(--bg-surface)]/55 p-6 sm:p-10 lg:col-span-7 lg:p-12">
          {/* Interactive View Switcher Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-3">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              PLATE {project.index} // {viewMode === 'visual' ? 'INTERFACE SPECIMEN' : project.secondaryTabLabel.toUpperCase()}
            </span>

            <div
              className="inline-flex border border-[var(--hairline-strong)] p-[2px]"
              role="tablist"
              aria-label={`${project.name} inspection mode`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'visual'}
                onClick={() => setViewMode('visual')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[10.5px] tracking-[0.08em] transition-colors cursor-pointer ${
                  viewMode === 'visual'
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Eye className="h-3 w-3" />
                <span>INTERFACE</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'architecture'}
                onClick={() => setViewMode('architecture')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[10.5px] tracking-[0.08em] transition-colors cursor-pointer ${
                  viewMode === 'architecture'
                    ? 'bg-[var(--accent)] text-white font-semibold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {project.mediaType === 'bagan-lab' ? (
                  <Terminal className="h-3 w-3" />
                ) : (
                  <Layers className="h-3 w-3" />
                )}
                <span>{project.secondaryTabLabel.toUpperCase()}</span>
              </button>
            </div>
          </div>

          {/* Stage Viewport */}
          <div className="flex-1">
            {viewMode === 'architecture' ? (
              project.mediaType === 'bagan-lab' ? (
                <BaganAStarLab />
              ) : (
                <div
                  className="theater-grid-bg flex h-full flex-col justify-between border border-[var(--theater-hairline)] p-6 sm:p-8"
                  style={{ backgroundColor: 'var(--theater-bg)', color: 'var(--theater-ink)' }}
                >
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--theater-lavender)]">
                      SYSTEM DOSSIER // {project.name.toUpperCase()}
                    </div>
                    <div className="mt-5 divide-y divide-[var(--theater-hairline)] border-y border-[var(--theater-hairline)]">
                      {project.secondaryInsights.map((item) => (
                        <div key={item.code} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                          <div className="font-mono-tech text-[11px] font-semibold tracking-[0.1em] text-[var(--theater-periwinkle)]">
                            {item.code}
                          </div>
                          <div>
                            <div className="font-display text-[17px] font-medium text-white">
                              {item.title}
                            </div>
                            <p className="mt-1 text-[13.5px] leading-[1.6] text-[var(--theater-secondary)]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 border-l-2 border-[#7447c8] pl-4">
                    {project.engineeringProof.map((bullet, idx) => (
                      <p key={idx} className="m-0 font-mono-tech text-[11.5px] leading-[1.6] text-[var(--theater-secondary)]">
                        — {bullet}
                      </p>
                    ))}
                  </div>
                </div>
              )
            ) : project.mediaType === 'mobile-strip' || project.mediaType === 'figma-strip' ? (
              <div className="crosshair-frame">
                <span className="crosshair-mark crosshair-tl" aria-hidden="true" />
                <span className="crosshair-mark crosshair-tr" aria-hidden="true" />
                <span className="crosshair-mark crosshair-bl" aria-hidden="true" />
                <span className="crosshair-mark crosshair-br" aria-hidden="true" />

                <div
                  className="theater-grid-bg border border-[var(--hairline-strong)] p-5 sm:p-7"
                  style={{ backgroundColor: 'var(--theater-bg)' }}
                >
                  <div className="grid grid-cols-3 gap-3 sm:gap-5">
                    {project.images.map((img, idx) => (
                      <div
                        key={img.src}
                        className={`overflow-hidden border border-[var(--theater-hairline-strong)] bg-[#060412] transition-transform duration-300 hover:-translate-y-1 ${
                          idx === 1 ? 'sm:-translate-y-2' : ''
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="crosshair-frame">
                <span className="crosshair-mark crosshair-tl" aria-hidden="true" />
                <span className="crosshair-mark crosshair-tr" aria-hidden="true" />
                <span className="crosshair-mark crosshair-bl" aria-hidden="true" />
                <span className="crosshair-mark crosshair-br" aria-hidden="true" />

                <div className="overflow-hidden border border-[var(--hairline-strong)] bg-[#0B0920]">
                  <img
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    loading="lazy"
                    className="aspect-[16/9.5] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.015]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Proof Footnote Strip */}
          <div className="mt-5 flex flex-col gap-1.5 border-t border-[var(--hairline)] pt-4 font-mono-tech text-[11px] leading-[1.55] text-[var(--ink-muted)]">
            {project.engineeringProof.map((line, i) => (
              <div key={i}>
                <span className="text-[var(--accent)]">0{i + 1}. </span>
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function FlagshipWork() {
  return (
    <section id="work" className="scroll-mt-20 border-b border-[var(--hairline)]">
      <div className="arch-shell">
        {/* Section Masthead */}
        <div className="grid grid-cols-1 gap-6 border-b border-[var(--hairline)] px-5 py-12 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-16">
          <div className="lg:col-span-7">
            <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              01 // SELECTED FLAGSHIP WORK
            </div>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.06] text-[var(--ink-primary)]">
              Systems built with{' '}
              <em className="font-medium italic text-[var(--accent)]">verifiable proof.</em>
            </h2>
          </div>
          <p className="m-0 text-[15.5px] leading-[1.65] text-[var(--ink-secondary)] lg:col-span-5">
            From .NET 10 modular monoliths and Gemini AI copilots to offline-first Flutter
            routing and 50+ screen Figma systems—toggle any plate to inspect the underlying
            architecture or live A* engine.
          </p>
        </div>

        {/* Flagship Case Study Dossiers */}
        <div>
          {FLAGSHIP_PROJECTS.map((project) => (
            <FlagshipDossier key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
